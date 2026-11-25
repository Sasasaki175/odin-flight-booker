class Passenger < ApplicationRecord
  belongs_to :booking
  
  validates :email, presence: true, uniqueness: true
  validates :name, presence: true
end
