import {sendCommunication} from './communications.js';
//const mailHost = import.meta.env.VITE_PUBLIC_EMAIL_SVR;
const useEmail = () => {
  const sendWelcomeEmail = (
    mailHost,
    client,
    emailTo,
    subject,
    name,
    host,
    controlPanelHost,
  ) => {
    return sendCommunication(mailHost, '/send-welcome-email', {
        client: client,
        to: emailTo,
        subject: subject,
        name: name,
        host: host,
        controlPanelHost: controlPanelHost,
      })
      .then((response) => {
        console.log("Email sent successfully....");
        // alert(
        //   "Account Created Successully. Please check your email to verify your account before logging in."
        // );
      })
      .catch((error) => {
        alert(error.message || 'Email delivery could not be confirmed. Please contact support before sending again.');
        return {ok:false,deliveryFailed:true};
        //console.error(error);
      });
  };

  const sendNewPersonelEmail = (
    mailHost,
    client,
    emailTo,
    facility,
    name,
    role,
    addedBy,
    newUserId
  ) => {
    console.log(
      "Sending email new user ",
      name,
      mailHost + "/send-new-user-email"
    );

    return sendCommunication(mailHost, '/send-new-user-email', {
        to: emailTo,
        facility: facility,
        name: name,
        client: client,
        role: role,
        addedBy: addedBy,
        newUserId: newUserId,
      }, newUserId ? 'new-user:'+newUserId : undefined)
      .then((response) => {
        alert(
          `An email has been sent to ${name} informing them of their new role.`
        );
      })
      .catch((error) => {
        alert(error.message || 'Email delivery could not be confirmed. Please contact support before sending again.');
        return {ok:false,deliveryFailed:true};
      });
  };
  return { sendWelcomeEmail, sendNewPersonelEmail };
};

export default useEmail;
