// Générer des particules animées
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                const size = Math.random() * 60 + 20;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.top = `${Math.random() * 100}%`;
                
                const duration = 6 + Math.random() * 12;
                const delay = Math.random() * 5;
                particle.style.animation = `float ${duration}s ${delay}s infinite ease-in-out`;
                
                particlesContainer.appendChild(particle);
            }
        }
        
        // Initialiser les particules
        createParticles();
        
        // Variables pour le calendrier
        let currentDate = new Date();
        let currentYear = currentDate.getFullYear();
        let currentMonth = currentDate.getMonth();
        let isAnnualView = false;
        
        const monthNames = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", 
                           "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
        const dayNames = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
        const dayNamesShort = ["D", "L", "M", "M", "J", "V", "S"];
        
        // Éléments DOM
        const currentDisplay = document.getElementById('current-display');
        const monthlyView = document.getElementById('monthly-view');
        const annualView = document.getElementById('annual-view');
        const yearSelect = document.getElementById('year-select');
        const monthSelect = document.getElementById('month-select');
        const monthlyViewBtn = document.getElementById('monthly-view-btn');
        const annualViewBtn = document.getElementById('annual-view-btn');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const todayBtn = document.getElementById('today-btn');
        const downloadMonthBtn = document.getElementById('download-month-btn');
        const previewYearBtn = document.getElementById('preview-year-btn');
        const downloadYearBtn = document.getElementById('download-year-btn');
        const annualPreviewModal = document.getElementById('annual-preview-modal');
        const annualPreviewContent = document.getElementById('annual-preview-content');
        const closeAnnualPreview = document.getElementById('close-annual-preview');
        const downloadAnnualPng = document.getElementById('download-annual-png');
        const downloadAnnualPdf = document.getElementById('download-annual-pdf');
        
        // Remplir les années (2020-2030)
        for (let year = 2020; year <= 2030; year++) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            if (year === currentYear) option.selected = true;
            yearSelect.appendChild(option);
        }
        
        // Initialiser le mois
        monthSelect.value = currentMonth;
        
        // Générer le calendrier mensuel
        function generateMonthlyCalendar(year, month) {
            currentDisplay.textContent = `${monthNames[month]} ${year}`;
            
            // Vider le calendrier (sauf les jours de la semaine)
            while (monthlyView.children.length > 7) {
                monthlyView.removeChild(monthlyView.lastChild);
            }
            
            const firstDay = new Date(year, month, 1);
            const lastDay = new Date(year, month + 1, 0);
            const firstDayIndex = firstDay.getDay();
            const daysInMonth = lastDay.getDate();
            
            // Jours vides avant le premier jour
            for (let i = 0; i < firstDayIndex; i++) {
                const emptyCell = document.createElement('div');
                emptyCell.className = 'calendar-date';
                monthlyView.appendChild(emptyCell);
            }
            
            // Jours du mois
            const today = new Date();
            const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();
            
            for (let day = 1; day <= daysInMonth; day++) {
                const dateCell = document.createElement('div');
                dateCell.className = 'calendar-date';
                dateCell.textContent = day;
                
                if (isCurrentMonth && day === today.getDate()) {
                    dateCell.classList.add('today');
                }
                
                monthlyView.appendChild(dateCell);
            }
        }
        
        // Générer le calendrier annuel
        function generateAnnualCalendar(year) {
            currentDisplay.textContent = `Année ${year}`;
            
            // Vider le calendrier annuel
            annualView.innerHTML = '';
            
            const today = new Date();
            
            // Générer les 12 mois
            for (let month = 0; month < 12; month++) {
                const monthElement = document.createElement('div');
                monthElement.className = 'annual-month';
                
                // En-tête du mois
                const monthHeader = document.createElement('div');
                monthHeader.className = 'month-header';
                monthHeader.textContent = monthNames[month];
                monthElement.appendChild(monthHeader);
                
                // Grille des jours
                const calendarGrid = document.createElement('div');
                calendarGrid.className = 'annual-calendar';
                
                // Jours de la semaine
                dayNamesShort.forEach(day => {
                    const dayElement = document.createElement('div');
                    dayElement.className = 'annual-day';
                    dayElement.textContent = day;
                    calendarGrid.appendChild(dayElement);
                });
                
                // Dates du mois
                const firstDay = new Date(year, month, 1);
                const lastDay = new Date(year, month + 1, 0);
                const firstDayIndex = firstDay.getDay();
                const daysInMonth = lastDay.getDate();
                
                // Cellules vides
                for (let i = 0; i < firstDayIndex; i++) {
                    const emptyCell = document.createElement('div');
                    emptyCell.className = 'annual-date';
                    calendarGrid.appendChild(emptyCell);
                }
                
                // Jours du mois
                for (let day = 1; day <= daysInMonth; day++) {
                    const dateCell = document.createElement('div');
                    dateCell.className = 'annual-date';
                    dateCell.textContent = day;
                    
                    // Aujourd'hui
                    if (year === today.getFullYear() && 
                        month === today.getMonth() && 
                        day === today.getDate()) {
                        dateCell.classList.add('today');
                    }
                    
                    calendarGrid.appendChild(dateCell);
                }
                
                monthElement.appendChild(calendarGrid);
                annualView.appendChild(monthElement);
            }
        }
        
        // Initialiser
        generateMonthlyCalendar(currentYear, currentMonth);
        
        // Changer de vue
        monthlyViewBtn.addEventListener('click', () => {
            isAnnualView = false;
            monthlyViewBtn.classList.add('active');
            annualViewBtn.classList.remove('active');
            monthlyView.style.display = 'grid';
            annualView.style.display = 'none';
            document.getElementById('month-label').textContent = 'Mois';
            generateMonthlyCalendar(currentYear, currentMonth);
        });
        
        annualViewBtn.addEventListener('click', () => {
            isAnnualView = true;
            annualViewBtn.classList.add('active');
            monthlyViewBtn.classList.remove('active');
            monthlyView.style.display = 'none';
            annualView.style.display = 'grid';
            document.getElementById('month-label').textContent = 'Mois (vue mensuelle)';
            generateAnnualCalendar(currentYear);
        });
        
        // Navigation
        prevBtn.addEventListener('click', () => {
            if (isAnnualView) {
                currentYear--;
                yearSelect.value = currentYear;
                generateAnnualCalendar(currentYear);
            } else {
                currentMonth--;
                if (currentMonth < 0) {
                    currentMonth = 11;
                    currentYear--;
                }
                monthSelect.value = currentMonth;
                yearSelect.value = currentYear;
                generateMonthlyCalendar(currentYear, currentMonth);
            }
        });
        
        nextBtn.addEventListener('click', () => {
            if (isAnnualView) {
                currentYear++;
                yearSelect.value = currentYear;
                generateAnnualCalendar(currentYear);
            } else {
                currentMonth++;
                if (currentMonth > 11) {
                    currentMonth = 0;
                    currentYear++;
                }
                monthSelect.value = currentMonth;
                yearSelect.value = currentYear;
                generateMonthlyCalendar(currentYear, currentMonth);
            }
        });
        
        todayBtn.addEventListener('click', () => {
            currentDate = new Date();
            currentYear = currentDate.getFullYear();
            currentMonth = currentDate.getMonth();
            
            yearSelect.value = currentYear;
            monthSelect.value = currentMonth;
            
            if (isAnnualView) {
                generateAnnualCalendar(currentYear);
            } else {
                generateMonthlyCalendar(currentYear, currentMonth);
            }
        });
        
        yearSelect.addEventListener('change', () => {
            currentYear = parseInt(yearSelect.value);
            if (isAnnualView) {
                generateAnnualCalendar(currentYear);
            } else {
                generateMonthlyCalendar(currentYear, currentMonth);
            }
        });
        
        monthSelect.addEventListener('change', () => {
            currentMonth = parseInt(monthSelect.value);
            if (!isAnnualView) {
                generateMonthlyCalendar(currentYear, currentMonth);
            }
        });
        
        // Télécharger le mois
        downloadMonthBtn.addEventListener('click', () => {
            downloadMonthBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Génération...';
            
            // Simuler la génération d'image avec html2canvas
            setTimeout(() => {
                const monthName = monthNames[currentMonth];
                
                // Créer un contenu pour le téléchargement
                const content = `
                    CALENDRIER ${monthName.toUpperCase()} ${currentYear}
                    
                    ${generateMonthTextCalendar(currentYear, currentMonth)}
                    
                    Généré avec Calendrier Annuel Animé
                    ${new Date().toLocaleDateString('fr-FR')}
                `;
                
                const blob = new Blob([content], { type: 'text/plain' });
                const link = document.createElement('a');
                link.download = `calendrier-${monthName}-${currentYear}.txt`;
                link.href = URL.createObjectURL(blob);
                link.click();
                
                downloadMonthBtn.innerHTML = '<i class="fas fa-download"></i> Télécharger le Mois';
            }, 1000);
        });
        
        // Fonction pour générer un calendrier textuel d'un mois
        function generateMonthTextCalendar(year, month) {
            const firstDay = new Date(year, month, 1);
            const lastDay = new Date(year, month + 1, 0);
            const firstDayIndex = firstDay.getDay();
            const daysInMonth = lastDay.getDate();
            
            let calendar = "Di Lu Ma Me Je Ve Sa\n";
            let week = "";
            
            // Jours vides au début
            for (let i = 0; i < firstDayIndex; i++) {
                week += "    ";
            }
            
            // Jours du mois
            for (let day = 1; day <= daysInMonth; day++) {
                week += day.toString().padStart(2, '0') + "  ";
                
                if ((day + firstDayIndex) % 7 === 0 || day === daysInMonth) {
                    calendar += week + "\n";
                    week = "";
                }
            }
            
            return calendar;
        }
        
        // Prévisualiser l'année
        previewYearBtn.addEventListener('click', () => {
            annualPreviewContent.innerHTML = '';
            
            // Créer la prévisualisation
            const preview = document.createElement('div');
            preview.style.padding = '1rem';
            preview.style.backgroundColor = 'white';
            preview.style.borderRadius = '10px';
            
            const title = document.createElement('h3');
            title.textContent = `Calendrier Annuel ${currentYear}`;
            title.style.textAlign = 'center';
            title.style.marginBottom = '1.5rem';
            title.style.color = '#4a6de5';
            preview.appendChild(title);
            
            // Grille des mois
            const monthsGrid = document.createElement('div');
            monthsGrid.style.display = 'grid';
            monthsGrid.style.gridTemplateColumns = 'repeat(3, 1fr)';
            monthsGrid.style.gap = '1rem';
            
            for (let month = 0; month < 12; month++) {
                const monthDiv = document.createElement('div');
                monthDiv.style.padding = '0.5rem';
                monthDiv.style.backgroundColor = '#f8f9fa';
                monthDiv.style.borderRadius = '8px';
                
                const monthTitle = document.createElement('div');
                monthTitle.textContent = monthNames[month];
                monthTitle.style.fontWeight = 'bold';
                monthTitle.style.textAlign = 'center';
                monthTitle.style.marginBottom = '0.5rem';
                monthDiv.appendChild(monthTitle);
                
                // Mini-calendrier
                const miniCal = document.createElement('div');
                miniCal.style.display = 'grid';
                miniCal.style.gridTemplateColumns = 'repeat(7, 1fr)';
                miniCal.style.gap = '2px';
                
                // Jours
                const firstDay = new Date(currentYear, month, 1);
                const lastDay = new Date(currentYear, month + 1, 0);
                const firstDayIndex = firstDay.getDay();
                const daysInMonth = lastDay.getDate();
                
                // Cellules vides
                for (let i = 0; i < firstDayIndex; i++) {
                    const empty = document.createElement('div');
                    empty.style.height = '20px';
                    miniCal.appendChild(empty);
                }
                
                // Jours du mois
                for (let day = 1; day <= daysInMonth; day++) {
                    const dayDiv = document.createElement('div');
                    dayDiv.textContent = day;
                    dayDiv.style.textAlign = 'center';
                    dayDiv.style.fontSize = '0.8rem';
                    dayDiv.style.padding = '2px';
                    
                    const today = new Date();
                    if (currentYear === today.getFullYear() && 
                        month === today.getMonth() && 
                        day === today.getDate()) {
                        dayDiv.style.backgroundColor = '#4a6de5';
                        dayDiv.style.color = 'white';
                        dayDiv.style.borderRadius = '50%';
                    }
                    
                    miniCal.appendChild(dayDiv);
                }
                
                monthDiv.appendChild(miniCal);
                monthsGrid.appendChild(monthDiv);
            }
            
            preview.appendChild(monthsGrid);
            annualPreviewContent.appendChild(preview);
            
            // Afficher la modal
            annualPreviewModal.style.display = 'flex';
        });
        
        // Fermer la modal
        closeAnnualPreview.addEventListener('click', () => {
            annualPreviewModal.style.display = 'none';
        });
        
        // Télécharger l'année complète en PNG
        downloadAnnualPng.addEventListener('click', async () => {
            downloadAnnualPng.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Génération...';
            
            try {
                // Créer un élément temporaire pour capturer
                const tempDiv = document.createElement('div');
                tempDiv.style.position = 'fixed';
                tempDiv.style.left = '-9999px';
                tempDiv.style.top = '0';
                tempDiv.style.width = '800px';
                tempDiv.style.backgroundColor = 'white';
                tempDiv.style.padding = '2rem';
                tempDiv.style.borderRadius = '10px';
                
                // Titre
                const title = document.createElement('h2');
                title.textContent = `Calendrier Annuel ${currentYear}`;
                title.style.textAlign = 'center';
                title.style.marginBottom = '2rem';
                title.style.color = '#4a6de5';
                tempDiv.appendChild(title);
                
                // Grille des mois
                const grid = document.createElement('div');
                grid.style.display = 'grid';
                grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
                grid.style.gap = '1rem';
                
                for (let month = 0; month < 12; month++) {
                    const monthDiv = document.createElement('div');
                    monthDiv.style.padding = '1rem';
                    monthDiv.style.backgroundColor = '#f8f9fa';
                    monthDiv.style.borderRadius = '8px';
                    
                    const monthTitle = document.createElement('div');
                    monthTitle.textContent = monthNames[month];
                    monthTitle.style.fontWeight = 'bold';
                    monthTitle.style.textAlign = 'center';
                    monthTitle.style.marginBottom = '0.5rem';
                    monthDiv.appendChild(monthTitle);
                    
                    // Calendrier
                    const calendarDiv = document.createElement('div');
                    calendarDiv.style.display = 'grid';
                    calendarDiv.style.gridTemplateColumns = 'repeat(7, 1fr)';
                    calendarDiv.style.gap = '3px';
                    
                    // Jours de la semaine
                    dayNamesShort.forEach(day => {
                        const dayDiv = document.createElement('div');
                        dayDiv.textContent = day;
                        dayDiv.style.textAlign = 'center';
                        dayDiv.style.fontSize = '0.8rem';
                        dayDiv.style.fontWeight = 'bold';
                        calendarDiv.appendChild(dayDiv);
                    });
                    
                    // Dates
                    const firstDay = new Date(currentYear, month, 1);
                    const lastDay = new Date(currentYear, month + 1, 0);
                    const firstDayIndex = firstDay.getDay();
                    const daysInMonth = lastDay.getDate();
                    
                    for (let i = 0; i < firstDayIndex; i++) {
                        const empty = document.createElement('div');
                        empty.style.height = '25px';
                        calendarDiv.appendChild(empty);
                    }
                    
                    for (let day = 1; day <= daysInMonth; day++) {
                        const dayDiv = document.createElement('div');
                        dayDiv.textContent = day;
                        dayDiv.style.textAlign = 'center';
                        dayDiv.style.padding = '3px';
                        dayDiv.style.fontSize = '0.9rem';
                        
                        const today = new Date();
                        if (currentYear === today.getFullYear() && 
                            month === today.getMonth() && 
                            day === today.getDate()) {
                            dayDiv.style.backgroundColor = '#4a6de5';
                            dayDiv.style.color = 'white';
                            dayDiv.style.borderRadius = '50%';
                        }
                        
                        calendarDiv.appendChild(dayDiv);
                    }
                    
                    monthDiv.appendChild(calendarDiv);
                    grid.appendChild(monthDiv);
                }
                
                tempDiv.appendChild(grid);
                document.body.appendChild(tempDiv);
                
                // Capturer avec html2canvas
                const canvas = await html2canvas(tempDiv, {
                    scale: 2,
                    backgroundColor: '#ffffff',
                    useCORS: true
                });
                
                document.body.removeChild(tempDiv);
                
                // Télécharger l'image
                const link = document.createElement('a');
                link.download = `calendrier-annuel-${currentYear}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
                
            } catch (error) {
                console.error('Erreur:', error);
                alert('Erreur lors de la génération. Utilisez le format PDF.');
            }
            
            downloadAnnualPng.innerHTML = '<i class="fas fa-download"></i> Télécharger en PNG';
        });
        
        // Télécharger l'année complète en PDF
        downloadAnnualPdf.addEventListener('click', () => {
            downloadAnnualPdf.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Génération...';
            
            // Utiliser jsPDF
            setTimeout(() => {
                try {
                    const { jsPDF } = window.jspdf;
                    const pdf = new jsPDF('p', 'mm', 'a4');
                    
                    // Titre
                    pdf.setFontSize(20);
                    pdf.setTextColor(74, 109, 229);
                    pdf.text(`Calendrier Annuel ${currentYear}`, 105, 20, { align: 'center' });
                    
                    pdf.setFontSize(12);
                    pdf.setTextColor(0, 0, 0);
                    
                    let yPosition = 40;
                    
                    // Générer chaque mois
                    for (let month = 0; month < 12; month++) {
                        if (month % 4 === 0 && month !== 0) {
                            pdf.addPage();
                            yPosition = 40;
                        }
                        
                        const xPosition = (month % 4) * 50 + 10;
                        
                        // Titre du mois
                        pdf.setFontSize(14);
                        pdf.text(monthNames[month], xPosition + 20, yPosition, { align: 'center' });
                        
                        // Jours de la semaine
                        pdf.setFontSize(10);
                        let x = xPosition;
                        dayNamesShort.forEach(day => {
                            pdf.text(day, x + 4, yPosition + 8);
                            x += 7;
                        });
                        
                        // Dates
                        const firstDay = new Date(currentYear, month, 1);
                        const lastDay = new Date(currentYear, month + 1, 0);
                        const firstDayIndex = firstDay.getDay();
                        const daysInMonth = lastDay.getDate();
                        
                        let row = 0;
                        let col = firstDayIndex;
                        
                        for (let day = 1; day <= daysInMonth; day++) {
                            const xPos = xPosition + col * 7;
                            const yPos = yPosition + 15 + row * 7;
                            
                            pdf.text(day.toString(), xPos + 4, yPos);
                            
                            col++;
                            if (col > 6) {
                                col = 0;
                                row++;
                            }
                        }
                        
                        if (month % 4 === 3) {
                            yPosition += 70;
                        }
                    }
                    
                    // Pied de page
                    pdf.setFontSize(10);
                    pdf.setTextColor(128, 128, 128);
                    pdf.text(`Généré le ${new Date().toLocaleDateString('fr-FR')}`, 105, 285, { align: 'center' });
                    pdf.text('Calendrier Annuel Animé - www.calendrier-annuel.com', 105, 290, { align: 'center' });
                    
                    pdf.save(`calendrier-annuel-${currentYear}.pdf`);
                    
                } catch (error) {
                    console.error('Erreur PDF:', error);
                    // Fallback: générer un fichier texte
                    const content = generateAnnualTextCalendar(currentYear);
                    const blob = new Blob([content], { type: 'text/plain' });
                    const link = document.createElement('a');
                    link.download = `calendrier-annuel-${currentYear}.txt`;
                    link.href = URL.createObjectURL(blob);
                    link.click();
                }
                
                downloadAnnualPdf.innerHTML = '<i class="fas fa-file-pdf"></i> Télécharger en PDF';
            }, 1000);
        });
        
        // Fonction pour générer un calendrier textuel annuel
        function generateAnnualTextCalendar(year) {
            let calendar = `CALENDRIER ANNEXE ${year}\n`;
            calendar += "=".repeat(50) + "\n\n";
            
            for (let month = 0; month < 12; month++) {
                calendar += `${monthNames[month].toUpperCase()} ${year}\n`;
                calendar += "-".repeat(30) + "\n";
                calendar += generateMonthTextCalendar(year, month);
                calendar += "\n";
            }
            
            calendar += "\nGénéré avec Calendrier Annuel Animé\n";
            calendar += `Date de génération: ${new Date().toLocaleDateString('fr-FR')}\n`;
            
            return calendar;
        }
        
        // Télécharger l'année complète directement
        downloadYearBtn.addEventListener('click', () => {
            downloadYearBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Génération...';
            
            // Générer le calendrier annuel en texte
            const content = generateAnnualTextCalendar(currentYear);
            const blob = new Blob([content], { type: 'text/plain' });
            const link = document.createElement('a');
            link.download = `calendrier-annuel-${currentYear}.txt`;
            link.href = URL.createObjectURL(blob);
            link.click();
            
            setTimeout(() => {
                downloadYearBtn.innerHTML = '<i class="fas fa-calendar-alt"></i> Télécharger l\'Année Complète';
            }, 1000);
        });
        
        // Formulaire newsletter
        document.getElementById('newsletter-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert(`Merci ${name}! Votre message a été envoyé.`);
                this.reset();
                submitBtn.innerHTML = 'Envoyer';
                submitBtn.disabled = false;
            }, 2000);
        });
        
        // Navigation fluide
        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });