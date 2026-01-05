$(document).ready(function () {
  $(window).scroll(function () {
    if ($(window).scrollTop() > 300) {
      $('#back-to-top').fadeIn();
    } else {
      $('#back-to-top').fadeOut();
    }
  });

  $('#back-to-top').click(function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });
});


$(document).ready(function () {

  $("#schemeForm").submit(function (e) {
    e.preventDefault();

    const name = $("#name").val().trim();
    const mobile = $("#mobile").val().trim();
    const email = $("#email").val().trim();
    const aadhaar = $("#aadhaar").val().trim();
    const scheme = $("#scheme").val();
    const state = $("#state").val().trim();

    if (
      name === "" || mobile === "" || email === "" ||
      aadhaar === "" || scheme === "" || state === ""
    ) {
      $("#formMessage").css("color", "red")
        .text("⚠️ Please fill all the fields.");
      return;
    }

    if (mobile.length !== 10 || isNaN(mobile)) {
      $("#formMessage").css("color", "red")
        .text("⚠️ Enter a valid 10-digit mobile number.");
      return;
    }

    if (aadhaar.length !== 12 || isNaN(aadhaar)) {
      $("#formMessage").css("color", "red")
        .text("⚠️ Enter a valid 12-digit Aadhaar number.");
      return;
    }

    $("#formMessage").css("color", "green")
      .text("&#9989 Registration successful! Our team will contact you soon.");


    $("#schemeForm")[0].reset();
  });

});