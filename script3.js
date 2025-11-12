
    document.getElementById('feedbackForm').addEventListener('submit', function(event) {
        
        event.preventDefault();

    
        const fname = document.getElementById('fname').value.trim();
        const lname = document.getElementById('lname').value.trim();
        const country = document.getElementById('country').value;
        const subject = document.getElementById('subject').value.trim();

        
        let errorMessages = [];

        
        if (!fname) {
            errorMessages.push("Please enter your first name.");
        }
        if (!lname) {
            errorMessages.push("Please enter your last name.");
        }
        if (!country) {
            errorMessages.push("Please select your country.");
        }
        if (!subject) {
            errorMessages.push("Please enter a message.");
        }

        
        if (errorMessages.length > 0) {
            alert(errorMessages.join('\n')); 
        } else {
            
           window.location.href = "display.html"; 
        }
    });
