/**
 * membership.js - Membership Management Logic
 * Handles adding and updating memberships
 */

/**
 * Add new membership
 */
function addMembership() {
    const memberId = document.getElementById('memberId').value.trim();
    const name = document.getElementById('memberName').value.trim();
    const email = document.getElementById('memberEmail').value.trim();

    // Get selected duration (radio button)
    const durationRadio = document.querySelector('input[name="duration"]:checked');
    const duration = durationRadio ? parseInt(durationRadio.value) : 6;

    // Validation - All fields mandatory
    if (!memberId || !name || !email) {
        alert('All fields are mandatory!');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Get existing memberships
    const memberships = JSON.parse(localStorage.getItem('memberships')) || [];

    // Generate membership number
    const membershipNumber = 'M' + String(memberships.length + 1).padStart(3, '0');

    // Calculate dates
    const startDate = new Date();
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + duration);

    // Create new membership object
    const newMembership = {
        membershipNumber: membershipNumber,
        userId: memberId,
        name: name,
        email: email,
        duration: duration,
        startDate: startDate.toISOString().split('T')[0],
        expiryDate: expiryDate.toISOString().split('T')[0],
        status: 'active',
        createdAt: new Date().toISOString()
    };

    // Add to memberships array
    memberships.push(newMembership);

    // Save to localStorage
    localStorage.setItem('memberships', JSON.stringify(memberships));

    alert('Membership added successfully!\nMembership Number: ' + membershipNumber + '\nExpiry Date: ' + newMembership.expiryDate);

    // Clear form
    document.getElementById('memberId').value = '';
    document.getElementById('memberName').value = '';
    document.getElementById('memberEmail').value = '';

    // Reset radio button to default (6 months)
    document.querySelector('input[name="duration"][value="6"]').checked = true;
}

/**
 * Search membership by number
 */
function searchMembership() {
    const membershipNumber = document.getElementById('updateMembershipNumber').value.trim();

    if (!membershipNumber) {
        alert('Please enter Membership Number');
        return;
    }

    // Get memberships from localStorage
    const memberships = JSON.parse(localStorage.getItem('memberships')) || [];

    // Find membership
    const membership = memberships.find(m => m.membershipNumber === membershipNumber);

    if (membership) {
        // Populate form fields
        document.getElementById('updateMemberName').value = membership.name;
        document.getElementById('updateMemberEmail').value = membership.email;
        document.getElementById('currentExpiryDate').value = membership.expiryDate;

        // Show membership details
        document.getElementById('membershipDetails').style.display = 'block';

        // Reset action radio to extend by default
        document.querySelector('input[name="action"][value="extend"]').checked = true;
    } else {
        alert('Membership not found!');
        document.getElementById('membershipDetails').style.display = 'none';
    }
}

/**
 * Update membership (extend or cancel)
 */
function updateMembership() {
    const membershipNumber = document.getElementById('updateMembershipNumber').value.trim();

    // Get selected action (radio button)
    const actionRadio = document.querySelector('input[name="action"]:checked');
    const action = actionRadio ? actionRadio.value : 'extend';

    // Get memberships from localStorage
    const memberships = JSON.parse(localStorage.getItem('memberships')) || [];

    // Find membership index
    const membershipIndex = memberships.findIndex(m => m.membershipNumber === membershipNumber);

    if (membershipIndex !== -1) {
        if (action === 'extend') {
            // Extend membership by 6 months (default extension)
            const currentExpiry = new Date(memberships[membershipIndex].expiryDate);
            currentExpiry.setMonth(currentExpiry.getMonth() + 6);

            memberships[membershipIndex].expiryDate = currentExpiry.toISOString().split('T')[0];
            memberships[membershipIndex].updatedAt = new Date().toISOString();

            alert('Membership extended successfully!\nNew Expiry Date: ' + memberships[membershipIndex].expiryDate);
        } else if (action === 'cancel') {
            // Cancel membership
            memberships[membershipIndex].status = 'cancelled';
            memberships[membershipIndex].cancelledAt = new Date().toISOString();

            alert('Membership cancelled successfully!');
        }

        // Save to localStorage
        localStorage.setItem('memberships', JSON.stringify(memberships));

        // Clear form
        document.getElementById('updateMembershipNumber').value = '';
        document.getElementById('membershipDetails').style.display = 'none';
    } else {
        alert('Membership not found!');
    }
}
