/**
 * membership.js - Add & Update Membership logic.
 * Admin-only feature for managing vendor memberships.
 *
 * Add Membership:
 *   - All fields mandatory
 *   - Duration options: 6 months, 1 year, 2 years (default = 6 months)
 *
 * Update Membership:
 *   - Membership Number is mandatory
 *   - Auto-populates fields based on Membership Number
 *   - Can extend (default = 6 months) or cancel membership
 */

(function () {
    // Check access: only admin can use this page
    checkAccess('admin');

    // Display username in navbar
    var session = getSession();
    if (session) {
        document.getElementById('navUser').textContent = session.username;
    }

    // Load existing memberships table on page load
    renderMembershipTable();

    // ---- TAB SWITCHING ----
    window.showMembershipSection = function (sectionId, btn) {
        // Hide all sections
        var sections = document.querySelectorAll('.section');
        for (var i = 0; i < sections.length; i++) {
            sections[i].style.display = 'none';
        }
        // Show selected section
        document.getElementById(sectionId).style.display = 'block';
        // Also show the membership table section (last section)
        var allSections = document.querySelectorAll('.section');
        allSections[allSections.length - 1].style.display = 'block';

        // Update active tab
        var tabs = document.querySelectorAll('.tab-btn');
        for (var j = 0; j < tabs.length; j++) {
            tabs[j].classList.remove('active');
        }
        btn.classList.add('active');

        // Reset messages
        hideMsg('addMsg');
        hideMsg('updateMsg');
        hideMsg('lookupError');
    };

    // ---- ADD MEMBERSHIP ----
    var addForm = document.getElementById('addMembershipForm');
    if (addForm) {
        addForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            var vendorName = document.getElementById('addVendorName').value.trim();
            var vendorEmail = document.getElementById('addVendorEmail').value.trim();
            var phone = document.getElementById('addVendorPhone').value.trim();
            var durationInput = document.querySelector('input[name="addDuration"]:checked');
            var active = document.getElementById('addActive').checked;

            // Validate all mandatory fields (requirement #10)
            if (!vendorName || !vendorEmail || !phone) {
                alert('All fields are mandatory. Please fill in all fields.');
                return;
            }

            var duration = parseInt(durationInput.value);

            // Generate membership number
            var nextNo = parseInt(localStorage.getItem('nextMembershipNo')) || 3;
            var membershipNo = 'MEM-' + String(nextNo).padStart(3, '0');

            // Create membership object
            var newMembership = {
                membershipNo: membershipNo,
                vendorName: vendorName,
                vendorEmail: vendorEmail,
                phone: phone,
                duration: duration,
                status: active ? 'active' : 'inactive',
                startDate: new Date().toISOString().split('T')[0]
            };

            // Save to localStorage
            var memberships = JSON.parse(localStorage.getItem('memberships')) || [];
            memberships.push(newMembership);
            localStorage.setItem('memberships', JSON.stringify(memberships));
            localStorage.setItem('nextMembershipNo', String(nextNo + 1));

            // Show success message
            showMsg('addMsg', 'Membership ' + membershipNo + ' added successfully!');

            // Reset form
            addForm.reset();
            // Re-check the default radio button (6 months)
            document.querySelector('input[name="addDuration"][value="6"]').checked = true;
            document.getElementById('addActive').checked = true;

            // Refresh table
            renderMembershipTable();
        });
    }

    // ---- LOOKUP MEMBERSHIP (for update) ----
    window.lookupMembership = function () {
        var membershipNo = document.getElementById('searchMembershipNo').value.trim();

        // Membership Number is mandatory (requirement)
        if (!membershipNo) {
            showMsg('lookupError', 'Membership Number is mandatory.');
            document.getElementById('lookupError').className = 'error-msg';
            document.getElementById('lookupError').style.display = 'block';
            return;
        }

        // Search in localStorage
        var memberships = JSON.parse(localStorage.getItem('memberships')) || [];
        var found = null;
        for (var i = 0; i < memberships.length; i++) {
            if (memberships[i].membershipNo === membershipNo) {
                found = memberships[i];
                break;
            }
        }

        if (found) {
            // Auto-populate fields (requirement: fields populated based on Membership Number)
            document.getElementById('updateMembershipNo').value = found.membershipNo;
            document.getElementById('updateVendorName').value = found.vendorName;
            document.getElementById('updateVendorEmail').value = found.vendorEmail;
            document.getElementById('updateVendorPhone').value = found.phone;
            document.getElementById('updateCurrentDuration').value = found.duration + ' months';
            document.getElementById('updateStatus').value = found.status;

            // Show the update form area
            document.getElementById('updateFormArea').style.display = 'block';
            hideMsg('lookupError');

            // Reset action to default (extend 6 months)
            document.querySelector('input[name="updateAction"][value="extend6"]').checked = true;
        } else {
            // Not found
            document.getElementById('updateFormArea').style.display = 'none';
            showMsg('lookupError', 'Membership not found. Please check the number.');
            document.getElementById('lookupError').className = 'error-msg';
            document.getElementById('lookupError').style.display = 'block';
        }
    };

    // ---- UPDATE MEMBERSHIP ----
    var updateForm = document.getElementById('updateMembershipForm');
    if (updateForm) {
        updateForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var membershipNo = document.getElementById('updateMembershipNo').value;
            var actionInput = document.querySelector('input[name="updateAction"]:checked');
            var action = actionInput.value;

            // Find and update in localStorage
            var memberships = JSON.parse(localStorage.getItem('memberships')) || [];
            for (var i = 0; i < memberships.length; i++) {
                if (memberships[i].membershipNo === membershipNo) {
                    if (action === 'cancel') {
                        // Cancel membership
                        memberships[i].status = 'cancelled';
                    } else {
                        // Extend membership
                        var extensionMonths = 6; // default
                        if (action === 'extend12') extensionMonths = 12;
                        if (action === 'extend24') extensionMonths = 24;

                        memberships[i].duration += extensionMonths;
                        memberships[i].status = 'active';
                    }
                    break;
                }
            }

            localStorage.setItem('memberships', JSON.stringify(memberships));

            // Show success message
            if (action === 'cancel') {
                showMsg('updateMsg', 'Membership ' + membershipNo + ' has been cancelled.');
            } else {
                showMsg('updateMsg', 'Membership ' + membershipNo + ' has been extended.');
            }

            // Refresh the display
            document.getElementById('updateFormArea').style.display = 'none';
            document.getElementById('searchMembershipNo').value = '';
            renderMembershipTable();
        });
    }

    // ---- RENDER MEMBERSHIP TABLE ----
    function renderMembershipTable() {
        var memberships = JSON.parse(localStorage.getItem('memberships')) || [];
        var container = document.getElementById('membershipTable');

        if (memberships.length === 0) {
            container.innerHTML = '<p>No memberships found.</p>';
            return;
        }

        var html = '<table>';
        html += '<tr><th>Membership No</th><th>Vendor</th><th>Email</th><th>Phone</th><th>Duration</th><th>Status</th><th>Start Date</th></tr>';
        for (var i = 0; i < memberships.length; i++) {
            var m = memberships[i];
            var statusClass = m.status === 'active' ? 'status-active' : 'status-cancelled';
            html += '<tr>';
            html += '<td>' + m.membershipNo + '</td>';
            html += '<td>' + m.vendorName + '</td>';
            html += '<td>' + m.vendorEmail + '</td>';
            html += '<td>' + m.phone + '</td>';
            html += '<td>' + m.duration + ' months</td>';
            html += '<td class="' + statusClass + '">' + m.status + '</td>';
            html += '<td>' + m.startDate + '</td>';
            html += '</tr>';
        }
        html += '</table>';
        container.innerHTML = html;
    }

    // ---- HELPER: Show/Hide messages ----
    function showMsg(id, text) {
        var el = document.getElementById(id);
        el.textContent = text;
        el.style.display = 'block';
        el.className = 'success-msg';
    }

    function hideMsg(id) {
        var el = document.getElementById(id);
        if (el) el.style.display = 'none';
    }
})();
