<?php
/**
 * Plugin Name: Clinistry AI Medical Receptionist Widget
 * Description: Adds the 1-line 24/7 Clinistry AI Receptionist (Aura Voice MD) floating button to your clinic WordPress site.
 * Version: 11.0.0
 * Author: Clinistry, LLC
 * Author URI: https://www.clinistryhealth.com/ai-receptionist
 */

add_action('wp_footer', function () {
    ?>
    <script
      src="https://rmrezai.github.io/ai-receptionist/aura-voice-widget.js"
      data-business="<?php echo esc_attr(get_bloginfo('name') ?: 'Medical Clinic Front Desk'); ?>"
      data-specialty="family_medicine"
      data-state="NC"
      data-label="Talk to AI Receptionist"
      defer
    ></script>
    <?php
});
