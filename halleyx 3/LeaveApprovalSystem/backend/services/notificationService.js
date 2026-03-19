exports.sendNotification = async (userId, message) => {
    // Mock notification service
    console.log(`[NOTIFICATION_SERVICE] To User ${userId}: ${message}`);
    // In a real system, you would integrate SendGrid, Twilio, or native web sockets here.
    return true;
};
