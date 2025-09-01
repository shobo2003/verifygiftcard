import React, { useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Menu } from "lucide-react";
import ShieldIcon from "./ShieldIcon";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';

const cardTypes = [
  "GooglePlay",
  "Amazon", 
  "Apple",
  "Steam",
  "Xbox",
  "Ebay",
  "Razor-Gold",
  "Sephora",
  "Nordstrom",
  "Nike",
  "Macy",
  "Mastercard",
  "Vanilla",
  "Walmart Visa",
  "Visa Slippery",
  "Amex"
];

const currencies = [
  "USD",
  "EUR",
  "GBP", 
  "AUD",
  "CAD"
];

export default function YourComponentName() {
  const formRef = useRef();
  const [cardType, setCardType] = useState('');
  const [currency, setCurrency] = useState('');
  const [cardAmount, setCardAmount] = useState('');
  const [redemptionCode, setRedemptionCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_w0uma1w',      // Replace with your actual Service ID
      'template_yivd2ga',     // Replace with your actual Template ID
      formRef.current,
      'enttEtXxenZ1IqgD0'       // Replace with your actual Public Key
    )
    .then(
      (result) => {
        console.log(result.text);
        alert('Form submitted successfully!');
      },
      (error) => {
        console.log(error.text);
        alert('There was an error submitting the form.');
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gift-purple to-gift-purple-dark">
      {/* Header code remains the same */}

      <div className="px-4 pb-4">
        <Card className="bg-gift-card-bg rounded-3xl p-6 shadow-lg">
          <h2 className="text-gift-text text-2xl font-bold mb-8 text-center">
            Check Card Status
          </h2>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            {/* Card Type */}
            <div>
              <label className="text-gift-text text-lg font-semibold block mb-3">
                Card Type
              </label>
              <Select value={cardType} onValueChange={setCardType} name="cardType">
                <SelectTrigger className="bg-gift-input-bg border-0 rounded-2xl h-14 text-base">
                  <SelectValue placeholder="Select Card Type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-0 text-white rounded-2xl max-h-80">
                  {cardTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Currency */}
            <div>
              <label className="text-gift-text text-lg font-semibold block mb-3">
                Currency
              </label>
              <Select value={currency} onValueChange={setCurrency} name="currency">
                <SelectTrigger className="bg-gift-input-bg border-0 rounded-2xl h-14 text-base">
                  <SelectValue placeholder="Select Currency" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-0 text-white rounded-2xl">
                  {currencies.map((curr) => (
                    <SelectItem key={curr} value={curr}>
                      {curr}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Card Amount */}
            <div>
              <label className="text-gift-text text-lg font-semibold block mb-3">
                Card Amount
              </label>
              <Input
                type="text"
                placeholder="Card Amount"
                value={cardAmount}
                name="cardAmount"
                onChange={(e) => setCardAmount(e.target.value)}
              />
            </div>

            {/* Redemption Code */}
            <div>
              <label className="text-gift-text text-lg font-semibold block mb-3">
                Redemption Code
              </label>
              <Input
                type="text"
                placeholder="Redemption Code"
                value={redemptionCode}
                name="redemptionCode"
                onChange={(e) => setRedemptionCode(e.target.value)}
              />
              <p className="text-gift-text-muted text-sm mt-3 text-center">
                Please make sure the codes you are about to input are correct and according to details
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button 
                type="submit"
                className="w-full bg-gift-red hover:bg-gift-red/90 text-white font-semibold text-lg h-14 rounded-full"
              >
                Verify
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Floating Action Button remains the same */}
    </div>
  );
}
