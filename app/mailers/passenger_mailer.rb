class PassengerMailer < ApplicationMailer
  default from: "notifications@example.com"

  def confirmation_email
    @passenger = params[:passenger]
    mail(to: @passenger.email, subject: "Flight booked successfully")
  end
end
