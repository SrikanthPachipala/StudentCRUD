$(document).ready(function() {
    $("#studentForm").validate({
        rules: {
            name: {
                required: true,
                minlength: 1
            },
            gender: {
                required: true,
                pattern: /^[MF]$/
            },
            dob: {
                date: true
            },
            email: {
                email: true
            },
            mobile: {
                digits: true,
                minlength: 10,
                maxlength: 15
            },
            phone: {
                digits: true,
                minlength: 10,
                maxlength: 15
            }
        },
        messages: {
            name: "Name is required",
            gender: "Gender must be M or F",
            dob: "Invalid date",
            email: "Invalid email format",
            mobile: "Mobile must be 10-15 digits",
            phone: "Phone must be 10-15 digits"
        },
        errorElement: "span",
        errorClass: "text-danger"
    });
});