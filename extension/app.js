// Cover Letter Generator App Logic

class CoverLetterApp {
    constructor() {
        this.profile = {
            name: '',
            contact: '',
            education: {
                university: '',
                degreeType: '',
                major: '',
                start: '',
                end: '',
                gpa: ''
            },
            skills: [],
            experiences: [],
            projects: [],
            extras: []
        };
        this.lastApiCall = null;
        
        // Initialize after a brief delay to ensure DOM is ready
        setTimeout(() => this.init(), 100);
    }

    async init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            await new Promise(resolve => {
                document.addEventListener('DOMContentLoaded', resolve);
            });
        }
        
        await this.loadData();
        this.setupEventListeners();
        this.setupAutosave();
        this.renderProfile();
    }

    // Data Management
    async loadData() {
        try {
            const result = await chrome.storage.local.get(['profile']);
            if (result.profile) {
                this.profile = { ...this.profile, ...result.profile };
            }
        } catch (error) {
            console.error('Error loading data:', error);
        }
    }

    async saveData() {
        try {
            await chrome.storage.local.set({
                profile: this.profile
            });
        } catch (error) {
            console.error('Error saving data:', error);
        }
    }

    setupAutosave() {
        let saveTimeout;
        const autosave = () => {
            clearTimeout(saveTimeout);
            saveTimeout = setTimeout(() => {
                this.saveData();
            }, 1000); // 1 second debounce
        };

        // Autosave on profile field changes
        const profileFields = ['profile-name', 'profile-contact', 'profile-university', 'profile-degree-type', 'profile-major', 'profile-education-start', 'profile-education-end', 'profile-education-gpa'];
        profileFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('input', autosave);
            }
        });

        // Autosave on job text changes
        const jobTextArea = document.getElementById('job-text');
        if (jobTextArea) {
            jobTextArea.addEventListener('input', autosave);
        }
    }

    // Event Listeners
    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Profile management
        document.getElementById('save-profile')?.addEventListener('click', () => {
            this.saveProfile();
        });

        document.getElementById('import-profile')?.addEventListener('click', () => {
            document.getElementById('import-file').click();
        });

        document.getElementById('export-profile')?.addEventListener('click', () => {
            this.exportProfile();
        });

        document.getElementById('import-file')?.addEventListener('change', (e) => {
            this.importProfile(e.target.files[0]);
        });

        // Skills management
        document.getElementById('skills-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addSkill(e.target.value.trim());
                e.target.value = '';
            }
        });

        // Experience and project management
        document.getElementById('add-experience')?.addEventListener('click', () => {
            this.addExperience();
        });

        document.getElementById('add-project')?.addEventListener('click', () => {
            this.addProject();
        });

        document.getElementById('add-extra')?.addEventListener('click', () => {
            this.addExtra();
        });

        // Cover letter generation
        document.getElementById('generate-btn')?.addEventListener('click', () => {
            this.generateCoverLetter();
        });

        document.getElementById('download-pdf')?.addEventListener('click', () => {
            this.downloadPDF();
        });

        // Error handling
        document.getElementById('retry-btn')?.addEventListener('click', () => {
            this.hideError();
            this.generateCoverLetter();
        });

        document.getElementById('save-logs-btn')?.addEventListener('click', () => {
            this.saveLogs();
        });

        document.querySelector('.modal-close')?.addEventListener('click', () => {
            this.hideError();
        });

        // Profile field updates
        document.getElementById('profile-name')?.addEventListener('input', (e) => {
            this.profile.name = e.target.value;
        });

        document.getElementById('profile-contact')?.addEventListener('input', (e) => {
            this.profile.contact = e.target.value;
        });

        document.getElementById('profile-university')?.addEventListener('input', (e) => {
            this.profile.education.university = e.target.value;
        });

        document.getElementById('profile-degree-type')?.addEventListener('input', (e) => {
            this.profile.education.degreeType = e.target.value;
        });

        document.getElementById('profile-major')?.addEventListener('input', (e) => {
            this.profile.education.major = e.target.value;
        });

        document.getElementById('profile-education-start')?.addEventListener('input', (e) => {
            this.profile.education.start = e.target.value;
        });

        document.getElementById('profile-education-end')?.addEventListener('input', (e) => {
            this.profile.education.end = e.target.value;
        });

        document.getElementById('profile-education-gpa')?.addEventListener('input', (e) => {
            this.profile.education.gpa = e.target.value;
        });
    }

    // UI Management
    switchTab(tabName) {
        try {
            // Update tab buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            const activeTabBtn = document.querySelector(`[data-tab="${tabName}"]`);
            if (activeTabBtn) activeTabBtn.classList.add('active');

            // Update tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            const activeTabContent = document.getElementById(`${tabName}-tab`);
            if (activeTabContent) activeTabContent.classList.add('active');
        } catch (error) {
            console.error('Error switching tabs:', error);
        }
    }

    showLoading() {
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) loadingOverlay.classList.remove('hidden');
    }

    hideLoading() {
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) loadingOverlay.classList.add('hidden');
    }

    showError(message, canRetry = true) {
        const errorMessage = document.getElementById('error-message');
        const retryBtn = document.getElementById('retry-btn');
        const errorModal = document.getElementById('error-modal');
        
        if (errorMessage) errorMessage.textContent = message;
        if (retryBtn) retryBtn.style.display = canRetry ? 'inline-flex' : 'none';
        if (errorModal) errorModal.classList.remove('hidden');
    }

    hideError() {
        const errorModal = document.getElementById('error-modal');
        if (errorModal) errorModal.classList.add('hidden');
    }

    showStatus(message, type = 'loading') {
        const statusEl = document.getElementById('generation-status');
        if (statusEl) {
            statusEl.textContent = message;
            statusEl.className = `status-message status-${type}`;
        }
    }

    // Profile Management
    renderProfile() {
        // Safely set profile field values
        const setFieldValue = (id, value) => {
            const element = document.getElementById(id);
            if (element) element.value = value || '';
        };
        
        setFieldValue('profile-name', this.profile.name);
        setFieldValue('profile-contact', this.profile.contact);
        setFieldValue('profile-university', this.profile.education?.university);
        setFieldValue('profile-degree-type', this.profile.education?.degreeType);
        setFieldValue('profile-major', this.profile.education?.major);
        setFieldValue('profile-education-start', this.profile.education?.start);
        setFieldValue('profile-education-end', this.profile.education?.end);
        setFieldValue('profile-education-gpa', this.profile.education?.gpa);
        
        this.renderSkills();
        this.renderExperiences();
        this.renderProjects();
        this.renderExtras();
    }

    renderSkills() {
        const container = document.getElementById('skills-list');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.profile.skills.forEach((skill, index) => {
            const skillEl = document.createElement('div');
            skillEl.className = 'skill-tag';
            skillEl.innerHTML = `
                ${skill}
                <button class="skill-remove" data-index="${index}">&times;</button>
            `;
            container.appendChild(skillEl);
        });

        // Add event listeners for remove buttons
        container.querySelectorAll('.skill-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.removeSkill(parseInt(e.target.dataset.index));
            });
        });
    }

    addSkill(skill) {
        if (skill && !this.profile.skills.includes(skill)) {
            this.profile.skills.push(skill);
            this.renderSkills();
            this.saveData();
        }
    }

    removeSkill(index) {
        this.profile.skills.splice(index, 1);
        this.renderSkills();
        this.saveData();
    }

    renderExperiences() {
        const container = document.getElementById('experiences-container');
        if (!container) return;
        
        container.innerHTML = '';

        this.profile.experiences.forEach((exp, index) => {
            const expEl = this.createExperienceElement(exp, index);
            container.appendChild(expEl);
        });
    }

    createExperienceElement(exp, index) {
        const div = document.createElement('div');
        div.className = 'experience-card';
        div.innerHTML = `
            <div class="card-header">
                <div class="card-title">
                    <input type="text" placeholder="Job Title" value="${exp.title || ''}" data-field="title" data-index="${index}">
                    <input type="text" placeholder="Company" value="${exp.company || ''}" data-field="company" data-index="${index}">
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                        <input type="text" placeholder="Start Date" value="${exp.start || ''}" data-field="start" data-index="${index}">
                        <input type="text" placeholder="End Date" value="${exp.end || ''}" data-field="end" data-index="${index}">
                        <input type="text" placeholder="Location" value="${exp.location || ''}" data-field="location" data-index="${index}">
                    </div>
                    <textarea placeholder="Role description (what you did in this role)..." style="margin-top: 0.5rem; min-height: 60px;" data-field="description" data-index="${index}">${(exp.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>
                </div>
                <div class="card-actions">
                    <button class="btn btn-secondary btn-sm add-bullet" data-index="${index}">Add Achievement</button>
                    <button class="btn btn-danger btn-sm remove-experience" data-index="${index}">Remove</button>
                </div>
            </div>
            <div class="bullet-list" data-index="${index}">
                <label style="font-weight: 500; margin-bottom: 0.5rem; display: block;">Key Achievements:</label>
                ${(exp.bullets || []).map((bullet, bulletIndex) => `
                    <div class="bullet-item">
                        <input type="text" placeholder="Specific achievement with metrics if possible..." value="${bullet}" data-bullet-index="${bulletIndex}">
                        <button class="bullet-remove" data-exp-index="${index}" data-bullet-index="${bulletIndex}">&times;</button>
                    </div>
                `).join('')}
            </div>
        `;

        // Add event listeners
        div.querySelectorAll('input[data-field], textarea[data-field]').forEach(input => {
            input.addEventListener('input', (e) => {
                const field = e.target.dataset.field;
                const expIndex = parseInt(e.target.dataset.index);
                this.profile.experiences[expIndex][field] = e.target.value;
                this.saveData();
            });
        });

        div.querySelectorAll('input[data-bullet-index]').forEach(input => {
            input.addEventListener('input', (e) => {
                const expIndex = index;
                const bulletIndex = parseInt(e.target.dataset.bulletIndex);
                this.profile.experiences[expIndex].bullets[bulletIndex] = e.target.value;
                this.saveData();
            });
        });

        div.querySelector('.add-bullet').addEventListener('click', () => {
            this.addExperienceBullet(index);
        });

        div.querySelector('.remove-experience').addEventListener('click', () => {
            this.removeExperience(index);
        });

        div.querySelectorAll('.bullet-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const expIndex = parseInt(e.target.dataset.expIndex);
                const bulletIndex = parseInt(e.target.dataset.bulletIndex);
                this.removeExperienceBullet(expIndex, bulletIndex);
            });
        });

        return div;
    }

    addExperience() {
        const newExp = {
            id: Date.now().toString(),
            title: '',
            company: '',
            start: '',
            end: '',
            location: '',
            description: '',
            bullets: []
        };
        this.profile.experiences.push(newExp);
        this.renderExperiences();
        this.saveData();
    }

    removeExperience(index) {
        this.profile.experiences.splice(index, 1);
        this.renderExperiences();
        this.saveData();
    }

    addExperienceBullet(expIndex) {
        if (!this.profile.experiences[expIndex].bullets) {
            this.profile.experiences[expIndex].bullets = [];
        }
        this.profile.experiences[expIndex].bullets.push('');
        this.renderExperiences();
        this.saveData();
    }

    removeExperienceBullet(expIndex, bulletIndex) {
        this.profile.experiences[expIndex].bullets.splice(bulletIndex, 1);
        this.renderExperiences();
        this.saveData();
    }

    renderProjects() {
        const container = document.getElementById('projects-container');
        if (!container) return;
        
        container.innerHTML = '';

        this.profile.projects.forEach((project, index) => {
            const projectEl = this.createProjectElement(project, index);
            container.appendChild(projectEl);
        });
    }

    createProjectElement(project, index) {
        const div = document.createElement('div');
        div.className = 'project-card';
        div.innerHTML = `
            <div class="card-header">
                <div class="card-title">
                    <input type="text" placeholder="Project Name" value="${project.name || ''}" data-field="name" data-index="${index}">
                    <textarea placeholder="Project description (what it does, technologies used)..." style="margin-top: 0.5rem; min-height: 60px;" data-field="description" data-index="${index}">${(project.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>
                </div>
                <div class="card-actions">
                    <button class="btn btn-secondary btn-sm add-bullet" data-index="${index}">Add Detail</button>
                    <button class="btn btn-danger btn-sm remove-project" data-index="${index}">Remove</button>
                </div>
            </div>
            <div class="bullet-list" data-index="${index}">
                <label style="font-weight: 500; margin-bottom: 0.5rem; display: block;">Key Details/Achievements:</label>
                ${(project.bullets || []).map((bullet, bulletIndex) => `
                    <div class="bullet-item">
                        <input type="text" placeholder="Technical detail, impact, or achievement..." value="${bullet}" data-bullet-index="${bulletIndex}">
                        <button class="bullet-remove" data-proj-index="${index}" data-bullet-index="${bulletIndex}">&times;</button>
                    </div>
                `).join('')}
            </div>
        `;

        // Add event listeners
        div.querySelectorAll('input[data-field], textarea[data-field]').forEach(input => {
            input.addEventListener('input', (e) => {
                const field = e.target.dataset.field;
                this.profile.projects[index][field] = e.target.value;
                this.saveData();
            });
        });

        div.querySelectorAll('input[data-bullet-index]').forEach(input => {
            input.addEventListener('input', (e) => {
                const bulletIndex = parseInt(e.target.dataset.bulletIndex);
                this.profile.projects[index].bullets[bulletIndex] = e.target.value;
                this.saveData();
            });
        });

        div.querySelector('.add-bullet').addEventListener('click', () => {
            this.addProjectBullet(index);
        });

        div.querySelector('.remove-project').addEventListener('click', () => {
            this.removeProject(index);
        });

        div.querySelectorAll('.bullet-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const projIndex = parseInt(e.target.dataset.projIndex);
                const bulletIndex = parseInt(e.target.dataset.bulletIndex);
                this.removeProjectBullet(projIndex, bulletIndex);
            });
        });

        return div;
    }

    addProject() {
        const newProject = {
            id: Date.now().toString(),
            name: '',
            description: '',
            bullets: []
        };
        this.profile.projects.push(newProject);
        this.renderProjects();
        this.saveData();
    }

    removeProject(index) {
        this.profile.projects.splice(index, 1);
        this.renderProjects();
        this.saveData();
    }

    addProjectBullet(projIndex) {
        if (!this.profile.projects[projIndex].bullets) {
            this.profile.projects[projIndex].bullets = [];
        }
        this.profile.projects[projIndex].bullets.push('');
        this.renderProjects();
        this.saveData();
    }

    removeProjectBullet(projIndex, bulletIndex) {
        this.profile.projects[projIndex].bullets.splice(bulletIndex, 1);
        this.renderProjects();
        this.saveData();
    }

    // Extras Management
    renderExtras() {
        const container = document.getElementById('extras-container');
        if (!container) return;
        
        container.innerHTML = '';

        this.profile.extras.forEach((extra, index) => {
            const extraEl = this.createExtraElement(extra, index);
            container.appendChild(extraEl);
        });
    }

    createExtraElement(extra, index) {
        const div = document.createElement('div');
        div.className = 'experience-card'; // Reuse same styling
        div.innerHTML = `
            <div class="card-header">
                <div class="card-title">
                    <input type="text" placeholder="Title/Type (e.g., Research Assistant, Certification)" value="${extra.title || ''}" data-field="title" data-index="${index}">
                    <input type="text" placeholder="Organization/Institution" value="${extra.organization || ''}" data-field="organization" data-index="${index}">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                        <input type="text" placeholder="Start Date" value="${extra.start || ''}" data-field="start" data-index="${index}">
                        <input type="text" placeholder="End Date (or 'Present')" value="${extra.end || ''}" data-field="end" data-index="${index}">
                    </div>
                    <textarea placeholder="Description of the experience, achievement, or certification..." style="margin-top: 0.5rem; min-height: 80px;" data-field="description" data-index="${index}">${(extra.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>
                </div>
                <div class="card-actions">
                    <button class="btn btn-danger btn-sm remove-extra" data-index="${index}">Remove</button>
                </div>
            </div>
        `;

        // Add event listeners
        div.querySelectorAll('input[data-field], textarea[data-field]').forEach(input => {
            input.addEventListener('input', (e) => {
                const field = e.target.dataset.field;
                const extraIndex = parseInt(e.target.dataset.index);
                this.profile.extras[extraIndex][field] = e.target.value;
                this.saveData();
            });
        });

        div.querySelector('.remove-extra').addEventListener('click', () => {
            this.removeExtra(index);
        });

        return div;
    }

    addExtra() {
        const newExtra = {
            id: Date.now().toString(),
            title: '',
            organization: '',
            start: '',
            end: '',
            description: ''
        };
        this.profile.extras.push(newExtra);
        this.renderExtras();
        this.saveData();
    }

    removeExtra(index) {
        this.profile.extras.splice(index, 1);
        this.renderExtras();
        this.saveData();
    }

    saveProfile() {
        this.saveData();
                this.showStatus('Profile saved successfully!', 'success');
                setTimeout(() => {
                    const statusEl = document.getElementById('generation-status');
                    if (statusEl) {
                        statusEl.textContent = '';
                    }
                }, 3000);
    }

    exportProfile() {
        const dataStr = JSON.stringify(this.profile, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `cover-letter-profile-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }

    async importProfile(file) {
        if (!file) return;
        
        try {
            const text = await file.text();
            const importedProfile = JSON.parse(text);
            
            // Validate profile structure
            if (typeof importedProfile === 'object') {
                this.profile = { ...this.profile, ...importedProfile };
                this.renderProfile();
                this.saveData();
                this.showStatus('Profile imported successfully!', 'success');
                setTimeout(() => {
                    const statusEl = document.getElementById('generation-status');
                    if (statusEl) {
                        statusEl.textContent = '';
                    }
                }, 3000);
            } else {
                throw new Error('Invalid profile format');
            }
        } catch (error) {
            this.showError('Failed to import profile. Please check the file format.');
        }
    }

    // Cover Letter Generation
    async generateCoverLetter() {
        const jobText = document.getElementById('job-text').value.trim();
        
        if (!jobText) {
            this.showError('Please enter a job description.', false);
            return;
        }

        if (!this.profile.name) {
            this.showError('Please complete your profile first.', false);
            return;
        }

        this.showLoading();
        this.showStatus('Generating cover letter...', 'loading');

        try {
            const requestData = {
                profile: this.profile,
                jobText: jobText
            };

            this.lastApiCall = {
                request: requestData,
                timestamp: new Date().toISOString()
            };

            const response = await fetch('http://localhost:8787/generateCoverLetter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP ${response.status}`);
            }

            const result = await response.json();
            this.lastApiCall.response = result;


            // Display the cover letter
            this.displayCoverLetter(result.coverLetter);
            
            // Save data
            await this.saveData();

            this.showStatus('Cover letter generated successfully!', 'success');
            const downloadBtn = document.getElementById('download-pdf');
            if (downloadBtn) downloadBtn.disabled = false;

        } catch (error) {
            console.error('Generation error:', error);
            this.showError(`Failed to generate cover letter: ${error.message}`);
            this.showStatus('Generation failed', 'error');
        } finally {
            this.hideLoading();
        }
    }

    displayCoverLetter(coverLetter) {
        // Switch to generate tab to ensure the preview element is visible
        this.switchTab('generate');
        
        // Wait a bit for tab switch to complete
        setTimeout(() => {
            const previewEl = document.querySelector('.letter-content');
            
            if (!previewEl) {
                console.error('Letter content element not found even after tab switch');
                return;
            }
            
            // Format the cover letter with proper structure
            const formattedLetter = this.formatCoverLetter(coverLetter);
            previewEl.innerHTML = formattedLetter;
        }, 100);
    }

    formatCoverLetter(coverLetter) {
        // Clean and properly format the cover letter
        const cleanLetter = coverLetter.trim();
        
        // Split into paragraphs using double line breaks
        const paragraphs = cleanLetter.split(/\n\n+/)
            .map(p => p.replace(/\n/g, ' ').trim())
            .filter(p => p.length > 10); // Filter out very short lines
        
        console.log('Formatting cover letter with', paragraphs.length, 'paragraphs');
        
        let formatted = `
            <div class="letter-header">
                <p><strong>${this.profile.name}</strong></p>
                <p>${this.profile.contact.replace(/\n/g, '<br>')}</p>
            </div>
            
            <div class="letter-date">
                <p>${new Date().toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                })}</p>
            </div>
            
            <p>Dear Hiring Manager,</p>
            
            <div class="letter-body">
        `;

        // Add each paragraph with proper spacing
        paragraphs.forEach((paragraph, index) => {
            if (paragraph.trim()) {
                console.log(`Paragraph ${index + 1}:`, paragraph.substring(0, 100) + '...');
                formatted += `<p style="margin-bottom: 1.5em; text-align: justify; line-height: 1.6;">${paragraph}</p>`;
            }
        });

        formatted += `
            </div>
            
            <div class="letter-closing" style="margin-top: 2em;">
                <p>Sincerely,</p>
                <br>
                <p>${this.profile.name}</p>
            </div>
        `;

        return formatted;
    }

    async downloadPDF() {
        try {
            // Show loading
            this.showStatus('Generating PDF...', 'loading');
            
            // Get the cover letter content
            const letterElement = document.querySelector('.letter-content');
            if (!letterElement) {
                throw new Error('No cover letter to download');
            }

            // Create PDF using jsPDF
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({
                orientation: 'portrait',
                unit: 'in',
                format: 'letter'
            });

            // Set font
            doc.setFont('times', 'normal');
            doc.setFontSize(11);

            // Margins
            const leftMargin = 1;
            const rightMargin = 1;
            const topMargin = 0.75;
            const lineHeight = 0.2;
            const pageWidth = 8.5;
            const textWidth = pageWidth - leftMargin - rightMargin;

            let currentY = topMargin;

            // Add header (name and contact)
            doc.setFontSize(12);
            doc.setFont('times', 'bold');
            doc.text(this.profile.name, leftMargin, currentY);
            currentY += lineHeight;

            doc.setFontSize(11);
            doc.setFont('times', 'normal');
            
            // Add contact info
            const contactLines = this.profile.contact.split('\n');
            contactLines.forEach(line => {
                if (line.trim()) {
                    doc.text(line.trim(), leftMargin, currentY);
                    currentY += lineHeight;
                }
            });

            currentY += lineHeight; // Extra space

            // Add date
            const today = new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
            doc.text(today, leftMargin, currentY);
            currentY += lineHeight * 2;

            // Add salutation
            doc.text('Dear Hiring Manager,', leftMargin, currentY);
            currentY += lineHeight * 2;

            // Get the actual generated cover letter from the formatted content
            const letterBodyDiv = letterElement.querySelector('.letter-body');
            let letterContent = '';
            
            if (letterBodyDiv) {
                // Extract just the paragraphs from the letter body
                const paragraphs = letterBodyDiv.querySelectorAll('p');
                letterContent = Array.from(paragraphs).map(p => p.textContent.trim()).filter(text => text).join('\n\n');
            } else {
                // Fallback: get all text and clean it
                letterContent = letterElement.textContent || letterElement.innerText;
                letterContent = letterContent
                    .replace(/Your generated cover letter will appear here\.\.\./, '')
                    .replace(/Harish Subburaj[\s\S]*?Dear Hiring Manager,/, '')
                    .replace(/Sincerely,[\s\S]*$/, '')
                    .trim();
            }

            // Split content into clean paragraphs
            const paragraphs = letterContent.split(/\n\s*\n/).filter(p => p.trim());

            // Add paragraphs with proper wrapping
            paragraphs.forEach(paragraph => {
                if (paragraph.trim()) {
                    const lines = doc.splitTextToSize(paragraph.trim(), textWidth);
                    lines.forEach(line => {
                        if (currentY > 10) { // If near bottom of page
                            doc.addPage();
                            currentY = topMargin;
                        }
                        doc.text(line, leftMargin, currentY);
                        currentY += lineHeight;
                    });
                    currentY += lineHeight; // Extra space between paragraphs
                }
            });

            // Add closing
            currentY += lineHeight;
            doc.text('Sincerely,', leftMargin, currentY);
            currentY += lineHeight * 3;
            doc.text(this.profile.name, leftMargin, currentY);

            // Generate filename
            const timestamp = new Date().toISOString().split('T')[0];
            const filename = `cover-letter-${timestamp}.pdf`;

            // Convert to blob
            const pdfBlob = doc.output('blob');
            
            // Create download URL
            const url = URL.createObjectURL(pdfBlob);
            
            // Use Chrome downloads API for direct download
            if (chrome && chrome.downloads) {
                chrome.downloads.download({
                    url: url,
                    filename: filename,
                    saveAs: false // Download directly to Downloads folder
                }, (downloadId) => {
                    if (chrome.runtime.lastError) {
                        console.error('Download failed:', chrome.runtime.lastError);
                        // Fallback to regular download
                        this.fallbackDownload(url, filename);
                    } else {
                        this.showStatus('PDF downloaded successfully!', 'success');
                        setTimeout(() => {
                            const statusEl = document.getElementById('generation-status');
                            if (statusEl) statusEl.textContent = '';
                        }, 3000);
                    }
                    
                    // Clean up
                    setTimeout(() => URL.revokeObjectURL(url), 1000);
                });
            } else {
                // Fallback for non-extension environment
                this.fallbackDownload(url, filename);
            }

        } catch (error) {
            console.error('PDF generation error:', error);
            this.showError('Failed to generate PDF. Please try again.');
            this.showStatus('PDF generation failed', 'error');
        }
    }

    fallbackDownload(url, filename) {
        // Fallback download method
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showStatus('PDF downloaded successfully!', 'success');
        setTimeout(() => {
            const statusEl = document.getElementById('generation-status');
            if (statusEl) statusEl.textContent = '';
        }, 3000);
        
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }


    // Debug functionality
    saveLogs() {
        if (!this.lastApiCall) {
            this.showError('No recent API call to save logs for.', false);
            return;
        }

        const logs = {
            timestamp: this.lastApiCall.timestamp,
            request: this.lastApiCall.request,
            response: this.lastApiCall.response || 'No response received'
        };

        const dataStr = JSON.stringify(logs, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `cover-letter-logs-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }
}

// Initialize the app when DOM is loaded
function initApp() {
    try {
        new CoverLetterApp();
    } catch (error) {
        console.error('Failed to initialize Cover Letter App:', error);
        // Retry after a short delay
        setTimeout(initApp, 1000);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    // DOM is already loaded
    initApp();
}
