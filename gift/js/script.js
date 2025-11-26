/* index*/
document.addEventListener('DOMContentLoaded', () => {
    const shopNowButtons = document.querySelectorAll('.shop-now');
    const popupMessage = document.getElementById('popup-message');

    shopNowButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Display the popup
            popupMessage.style.display = 'block';

            // Hide the popup after 3 seconds
            setTimeout(() => {
                popupMessage.style.display = 'none';
            }, 3000); // 3000 milliseconds = 3 seconds
        });
    });
});

/*category*/
document.addEventListener('DOMContentLoaded', () => {
    // Select all filter dropdown elements
    const dropdowns = document.querySelectorAll('.filter-dropdown');

    dropdowns.forEach(dropdown => {
        // Add click listener to each main dropdown area
        dropdown.addEventListener('click', (event) => {
            const content = dropdown.querySelector('.dropdown-content');
            
            // Toggle visibility for the clicked dropdown's content
            if (content.style.display === 'block') {
                content.style.display = 'none';
            } else {
                // Optional: Close all other open dropdowns first (single-open behavior)
                document.querySelectorAll('.dropdown-content').forEach(otherContent => {
                    otherContent.style.display = 'none';
                });
                content.style.display = 'block';
            }
            
            // Stop propagation if a checkbox or button inside was clicked
            if (event.target.tagName === 'INPUT' || event.target.tagName === 'BUTTON') {
                event.stopPropagation();
            }
        });
    });

    // Close dropdowns if user clicks outside of them
    window.onclick = function(event) {
        if (!event.target.matches('.filter-dropdown, .filter-dropdown *')) {
            const dropdownContents = document.querySelectorAll('.dropdown-content');
            dropdownContents.forEach(content => {
                if (content.style.display === 'block') {
                    content.style.display = 'none';
                }
            });
        }
    }
});
/*upi id*/
// Get references to the button and pop-up elements
const proceedButton = document.getElementById('proceed-button');
const popup = document.getElementById('popup');
const nameInput = document.getElementById('name');
const upiIdInput = document.getElementById('upi-id');

// Function to show the pop-up
function showPopup() {
    // Basic validation
    if (nameInput.value.trim() === '' || upiIdInput.value.trim() === '') {
        alert('Please fill in all fields.');
        return;
    }
    popup.style.display = 'flex';
}

// Function to close the pop-up
function closePopup() {
    popup.style.display = 'none';
    // Optional: clear inputs after success
    nameInput.value = '';
    upiIdInput.value = '';
}

// Event listener for the proceed button click
proceedButton.addEventListener('click', showPopup);

// Close the pop-up if the user clicks outside of the content area
window.onclick = function(event) {
    if (event.target == popup) {
        closePopup();
    }
}