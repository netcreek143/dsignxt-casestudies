// common scripts //
var window_width = 0;
var window_height = 0;
var banner_width = 2874;
var banner_height = 1714;
var menuEasing = [500, 20];
var menuInSpeed = 1200;
var menuOutSpeed = 800;
var menuLayDelay = 100;
var mainMenuEasing = 'ease-out';
var mainMenuInSpeed = 1000;
var mainMenuOutSpeed = 200;
var mainMenuHeight = 200;

var init = function () {
    trace('DOM init');

    // re-arrange content //
    reArrangeContent();
    // for the first time only //

}

var reArrangeContent = function () {
        // window inner width & height //
        window_width = $(window).innerWidth();
        window_height = $(window).innerHeight();

        // calc the banner height //
        banner_height = Number((window_width * banner_height) / banner_width);
        banner_width = window_width;


        // for ref use only //
        $('#dispcon').html(window_width + 'x' + window_height);

        // height adjust for video //
        //    $('.videoitm iframe').height($('.videoitm').height());

        // height for the map //
        $('#map-canvas').height($('.mapholder').height());

        $(window).trigger('scroll');

    }
// trace script //
var trace = function (parm) {
    if (window.console) {
        console.log(parm);
    }
}

// *************************************** app ready *************************************** //
$(function(){ 
    
setTimeout(function() {
                $('.content').addClass("anmtr");
            }, 10);
    
     $(window).scroll(function (e) {
        // sticky header //
       e.preventDefault();

        if ($(this).scrollTop() > 16) {
            $('.head').addClass('shead');
           $('header').addClass('xhead');
        } else {
            $('.head').removeClass('shead');
            $('header').removeClass('xhead');
        }
        
    });
    $('.mnulnk').on('click', function (e) {
        e.preventDefault();
        $(this).toggleClass('opened');
        $('.sldmnu').toggleClass('mnuopn');
    });
    $('.opts > li:first-child > a').on('click', function (e) {
        e.preventDefault();
        $(this).parent().toggleClass('active');
        $('.mbsbmnu').slideToggle();
    });
    $('.foot_2 > ul > li:first-child > a').on('click', function (e) {
        e.preventDefault();
        $(this).parent().toggleClass('active');
        $('.sub_foot').slideToggle();
    });
    
    $('.servchm > a').hover(function(e){
        e.preventDefault();
        $(this).parent().addClass('active');
        $('.submenu').addClass('active');
    })
    $('.mmolay').hover(function(e){
        e.preventDefault();
        $('.servchm').removeClass('active');
        $('.submenu').removeClass('active');
    })
  
    
    $('.footer2 > a').click(function (e) {
        e.preventDefault();
         $(this).toggleClass("active");
        $('.subfooter', $(this).parent()).slideToggle();
    });
    $('.conlocs').click(function(e) {
                e.preventDefault();
                var stOff = Number($($(this).attr('href')).offset().top) - (($('.head').height()));
                $('html, body').animate({
                    scrollTop: stOff
                }, 500);

            });
    $('.crlpp2 > input').hover(function(){
        $('.crlpp2 > a').addClass('active');
    },
    function(){
        $('.crlpp2 > a').removeClass('active');
    });
     $('.faqrma > a').hover(function(){
        $(this).addClass('active');
    },
    function(){
        $(this).removeClass('active');
    });
    //Marque for dsignxt
    if($(window).width() < 600){
     let marqueeCarouselSpeed
  if (document.querySelector('.marquee-carousel').dataset.speed) { marqueeCarouselSpeed = document.querySelector('.marquee-carousel').dataset.speed; } else { marqueeCarouselSpeed = 10000; }

let marqueeCarousel = new Swiper(".marquee-carousel", {
  autoplay: {
    delay: 1,
    disableOnInteraction: false,
    pauseOnMouseEnter: false,
  },
  slidesPerView: 1,
  speed: marqueeCarouselSpeed, // FOR MARQUEE SPEED
  spaceBetween: 20,
  resistance: true,
  resistanceRatio: 0,
  loop: true,
  allowTouchMove: true,
});
    }
    //blink
    setInterval(function() {
    $('.bookcal').addClass('blink');

    setTimeout(function() {
        $('.bookcal').removeClass('blink');
    }, 1000);

}, 2000);
    
    //popup contatct
    $('.cntcntlk > .faqrma a,.topnld1 > a,.prjserc1 .faqrma a,.mbfilser1.faqrma > a, .contacthm a, .stkycl a.eenquire').click(function (e) {
        e.preventDefault();
         $('.ourxperts').addClass("active");
    });
    $('a.cpopcls').click(function (e) {
        e.preventDefault();
         $('.ourxperts').removeClass("active");
          sessionStorage.setItem('popupShown', 'true');
    });
    $('.crlis7 > a').click(function (e) {
        e.preventDefault();
         $(this).toggleClass("active");
        $('.crlis8', $(this).parent()).slideToggle();
    });
    $('.crlis8 > li > a').click(function (e) {
        e.preventDefault();
         $(this).parent().siblings().removeClass("active");
        $(this).parent().addClass("active");
         $('.crlis7 > a').removeClass('active');
        $('.crlis7 > a').text($(this).text());
        $('.crlis8').slideUp();
    });
});
$(document).ready(function() {
    // Add 'active' class when the input is focused or typed in
    $('.crims').on('focus input', function() {
        $(this).closest('.crlis1').addClass('active');
    });
        $('.crolis1 > textarea').on('focus input', function() {
        $(this).closest('.crolis1').addClass('active');
    });

    // Remove 'active' class when clicking outside of any input container
    $(document).on('click', function(event) {
        $('.crlis1').each(function() {
            // Check if the click was outside this container
            if (!$(event.target).closest(this).length) {
                var $inputField = $(this).find('.crims');
                // Remove the 'active' class only if the input is empty
                if ($inputField.val().trim() === '') {
                    $(this).removeClass('active');
                }
            }
        });
         $('.crolis1').each(function() {
            // Check if the click was outside this container
            if (!$(event.target).closest(this).length) {
                var $inputField1 = $(this).find('.crolis1 > textarea');
                // Remove the 'active' class only if the input is empty
             //   if ($inputField1.val().trim() === '') {
                    if ($inputField1.length && ($inputField1.val() || '').trim() === '') {

                    $(this).removeClass('active');
                }
            }
        });
    });

    // Prevent removing 'active' class when clicking inside an input container
    $('.crlis1,.crolis1').on('click', function(event) {
        event.stopPropagation();
    });
});
const isStaging = window.location.origin.includes('webflow.io');

// js animation
const scriptAnim = document.createElement('script');
scriptAnim.src = isStaging
  ? 'https://slater.app/826/2754.js'
  : 'https://slater-app.s3.amazonaws.com/slater/826/2754.js?v=1.2';
scriptAnim.defer = true;
document.body.appendChild(scriptAnim);


         jQuery(function() {
         
             jQuery.validator.addMethod("mobilevalue", function(value, element) {
                 return this.optional(element) || value.match(/^[6-9][0-9]{9}$/);
             }, "This Field should contain valid number.");
         
             jQuery.validator.addMethod("alpha", function(value, element) {
                 return this.optional(element) || value == value.match(/^[a-zA-Z\s]+$/);
             }, "The This field must contain only letters.");
         
             $.validator.addMethod("loginRegex", function(value, element) {
                 return this.optional(element) || /^[a-zA-Z\s]+$/.test(value);
             }, "Username must contain only letters or dashes.");
         
             $.validator.addMethod("check", function(value, elem, param) {
                 if ($(".crad:checkbox:checked").length > 0) {
                     return true;
                 } else {
                     return false;
                 }
         
             }, "You must select at least one project!");
         
             $("#cals").validate({
         
                 rules: {
                     name: {
                         required: true,
                         alpha: true,
                         minlength: 3,
                         maxlength: 25
                     },
                     email: {
                         required: true
                     },
                     mobile: {
                         required: true,
                         // number: true,
                         // mobilevalue: true,
                         // minlength: 10,
                         // maxlength: 10
                     }
                 },
         
                 messages: {
         
                     name: {
                         required: "",
                         minlength: "The  Name should be at least 3 characters.",
                         maxlength: "The Name can not exceed 25 characters in length.",
                         alpha: "The  Name must contain only letters."
                     },
                     email: {
                         required: "",
                         email: "Enter a valid email address."
                     },
                     mobile: {
                         required: "",
                         // number: "The Mobile number must contain only numbers.",
                         // minlength: "The Mobile number at least 10 characters",
                         // maxlength: "The Mobile number can not exceed 12 characters in length.",
                         // mobilevalue: "Enter a valid Mobile number"
                     }
                 },
                 //errorPlacement: function(error, element) {},
                 errorElement: "em",
             });
             $("#sbtnc").click(function() {
                 if ($("form#cals").valid()) {
                    var siteKey = document.querySelector('meta[name="recaptcha-site-key"]').getAttribute('content');
                        grecaptcha.ready(function() {
                            grecaptcha.execute(siteKey, {action: 'main_enquiry_form'}).then(function(token) {
                                // Set the reCAPTCHA token
                                document.getElementById('g-recaptcha-response-cals').value = token;
                     var msg = 'Your details have been successfully submitted. Our team will review your request and get back to you shortly.<br><br>Get ready to elevate your brand with Dsignxt!';
                    // $('#message p').html(msg);
                    // $('#overlay').addClass('closes');
                     $('#cals').prop('disabled', true);
                     setTimeout(function() {
                         $('#cals').prop('disabled', false);
                     }, 3000);
                     $.ajax({
                         type: "POST",
                         url: "https://www.dsignxt.com/forms",
                         data: $('#cals').serialize(),
                         success: function(msg) { // alert(msg);
                           
                           // window.location.href = "https://www.dsignxt.com/thankyou/?thank=yes";exit;
                             $("#cals")[0].reset();

                         }
                     });
                     $("#cals")[0].reset();
                     gtag_report_conversion();
                     localStorage.setItem('formSubmitted', 'true');
                            sessionStorage.setItem('popupShown', 'true');
                            window.location.href = "https://www.dsignxt.com/thankyou/?thank=yes";exit;
                    
                    });
                     });
                 }
                  return false;
             });

             $("#cals34").validate({
         
                 rules: {
                     name: {
                         required: true,
                         alpha: true,
                         minlength: 3,
                         maxlength: 25
                     },
                     email: {
                         required: true
                     },
                     mobile: {
                         required: true,
                         // number: true,
                         // mobilevalue: true,
                         // minlength: 10,
                         // maxlength: 10
                     }
                 },
         
                 messages: {
         
                     name: {
                         required: "",
                         minlength: "The  Name should be at least 3 characters.",
                         maxlength: "The Name can not exceed 25 characters in length.",
                         alpha: "The  Name must contain only letters."
                     },
                     email: {
                         required: "",
                         email: "Enter a valid email address."
                     },
                     mobile: {
                         required: "",
                         // number: "The Mobile number must contain only numbers.",
                         // minlength: "The Mobile number at least 10 characters",
                         // maxlength: "The Mobile number can not exceed 12 characters in length.",
                         // mobilevalue: "Enter a valid Mobile number"
                     }
                 },
                 //errorPlacement: function(error, element) {},
                 errorElement: "em",
             });
             $("#sbtnc34").click(function() {
                 if ($("form#cals34").valid()) {
                    var siteKey = document.querySelector('meta[name="recaptcha-site-key"]').getAttribute('content');
                        grecaptcha.ready(function() {
                            grecaptcha.execute(siteKey, {action: 'main_enquiry_form'}).then(function(token) {
                                // Set the reCAPTCHA token
                                document.getElementById('g-recaptcha-response').value = token;
                     var msg = 'Your details have been successfully submitted. Our team will review your request and get back to you shortly.<br><br>Get ready to elevate your brand with Dsignxt!';
                    // $('#message p').html(msg);
                    // $('#overlay').addClass('closes');
                     $('#sbtnc34').prop('disabled', true);
                            $('.ourxperts').fadeOut(10000, function() {
                                $(this).removeClass('active');
                            });


                     setTimeout(function() {
                         $('#cals34').prop('disabled', false);
                     }, 3000);
                     $.ajax({
                         type: "POST",
                         url: "https://www.dsignxt.com/forms",
                         data: $('#cals34').serialize(),
                         success: function(msg) { // alert(msg);
                           
                            window.location.href = "https://www.dsignxt.com/thankyou/?thank=yes";exit;
                             $("#cals34")[0].reset();

                         }
                     });
                     $("#cals34")[0].reset();
                     gtag_report_conversion();
                     localStorage.setItem('formSubmitted', 'true');
                            sessionStorage.setItem('popupShown', 'true');
                        //    window.location.href = "https://www.dsignxt.com/thankyou/?thank=yes";exit;
                    
                    });
                     });
                 }
                  return false;
             });


         });
