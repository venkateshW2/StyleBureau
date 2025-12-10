
        let currentStep = 1;
        const totalSteps = document.querySelectorAll('.form-step').length;

        // Progress bar update
        function updateProgress() {
            const progress = (currentStep / totalSteps) * 100;
            document.getElementById('progressFill').style.width = progress + '%';
            document.getElementById('progressText').textContent = `Step ${currentStep} of ${totalSteps}`;
        }

        // Next step
        function nextStep() {
            const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
            const inputs = currentStepElement.querySelectorAll('input[required], textarea[required], select[required]');

            let isValid = true;
            inputs.forEach(input => {
                if (!input.checkValidity()) {
                    isValid = false;
                    input.reportValidity();
                }
            });

            if (!isValid) return;

            // Save to localStorage
            saveFormData();

            currentStepElement.classList.remove('active');
            currentStep++;
            document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
            updateProgress();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Previous step
        function prevStep() {
            document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
            currentStep--;
            document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
            updateProgress();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Save form data to localStorage
        function saveFormData() {
            const formData = new FormData(document.getElementById('consultationForm'));
            const data = {};
            formData.forEach((value, key) => {
                if (data[key]) {
                    if (Array.isArray(data[key])) {
                        data[key].push(value);
                    } else {
                        data[key] = [data[key], value];
                    }
                } else {
                    data[key] = value;
                }
            });
            const formType = getFormType();
            const storageKey = `${formType}ConsultationData`;
            localStorage.setItem(storageKey, JSON.stringify(data));
        }

        // Load form data from localStorage
        function loadFormData() {
            const formType = getFormType();
            const storageKey = `${formType}ConsultationData`;
            const savedData = localStorage.getItem(storageKey);
            if (savedData) {
                const data = JSON.parse(savedData);
                Object.keys(data).forEach(key => {
                    const input = document.querySelector(`[name="${key}"]`);
                    if (input) {
                        if (input.type === 'checkbox' || input.type === 'radio') {
                            if (Array.isArray(data[key])) {
                                data[key].forEach(value => {
                                    const specificInput = document.querySelector(`[name="${key}"][value="${value}"]`);
                                    if (specificInput) specificInput.checked = true;
                                });
                            } else {
                                const specificInput = document.querySelector(`[name="${key}"][value="${data[key]}"]`);
                                if (specificInput) specificInput.checked = true;
                            }
                        } else {
                            input.value = data[key];
                        }
                    }
                });
            }
        }

        // Detect form type from current page
        function getFormType() {
            const path = window.location.pathname;
            const filename = path.split('/').pop();

            if (filename.includes('bridal')) return 'bridal';
            if (filename.includes('virtual')) return 'virtual';
            if (filename.includes('shopping')) return 'shopping';
            if (filename.includes('occasion')) return 'occasion';
            if (filename.includes('wardrobe')) return 'wardrobe';
            if (filename.includes('seasonal')) return 'seasonal';

            return 'bridal'; // default fallback
        }

        // Form submission
        document.getElementById('consultationForm').addEventListener('submit', async function(e) {
            e.preventDefault();

            // Hide form, show loading
            document.querySelector('.form-step.active').style.display = 'none';
            document.getElementById('loading').classList.add('active');

            // Collect all form data
            const formData = new FormData(this);
            const data = {};

            // First pass: collect all form fields
            const checkboxFields = new Set();
            const allInputs = this.querySelectorAll('input[type="checkbox"]');
            allInputs.forEach(input => {
                checkboxFields.add(input.name);
            });

            // Second pass: handle form data
            formData.forEach((value, key) => {
                if (data[key]) {
                    // Field already exists - make it an array
                    if (Array.isArray(data[key])) {
                        data[key].push(value);
                    } else {
                        data[key] = [data[key], value];
                    }
                } else {
                    // New field - check if it's a checkbox field
                    if (checkboxFields.has(key)) {
                        // Always store checkbox values as arrays (even single values)
                        data[key] = [value];
                    } else {
                        data[key] = value;
                    }
                }
            });

            // Keep arrays as arrays - Airtable Multiple select fields need arrays
            // No need to convert to comma-separated strings

            try {
                // Detect form type and submit to Airtable
                const formType = getFormType();

                // Submit to Airtable (mapping happens inside submitConsultationToAirtable)
                await submitConsultationToAirtable(formType, data);

                // Clear localStorage based on form type
                const storageKey = `${formType}ConsultationData`;
                localStorage.removeItem(storageKey);

                // Show thank you message
                document.getElementById('loading').classList.remove('active');
                document.getElementById('thankYou').classList.add('active');

            } catch (error) {
                console.error('Error:', error);
                alert('There was an error submitting the form. Please try again or contact us directly.');
                document.getElementById('loading').classList.remove('active');
                document.querySelector('.form-step.active').style.display = 'block';
            }
        });

        // Load saved data on page load
        window.addEventListener('load', loadFormData);

        // Initialize progress bar
        updateProgress();
  