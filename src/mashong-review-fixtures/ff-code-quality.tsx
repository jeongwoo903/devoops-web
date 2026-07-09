"use client";

import { useEffect, useState } from "react";

type Role = "viewer" | "admin";

type CheckoutActionProps = {
  role: Role;
  totalPrice: number;
  isVip: boolean;
  canSubmit: boolean;
};

export function CheckoutAction({ role, totalPrice, isVip, canSubmit }: CheckoutActionProps) {
  const [animateButton, setAnimateButton] = useState(false);

  useEffect(() => {
    if (role !== "viewer" && totalPrice > 30000) {
      setAnimateButton(true);
    }
  }, [role, totalPrice]);

  return role === "viewer" ? (
    <button type="button" disabled>
      View only
    </button>
  ) : isVip ? (
    <button type="submit" data-animate={animateButton}>
      Pay {Math.floor(totalPrice * 0.85)}
    </button>
  ) : canSubmit ? (
    <button type="submit">Pay {totalPrice}</button>
  ) : (
    <button type="button" disabled>
      Missing information
    </button>
  );
}

export function ShippingFormFields() {
  const [country, setCountry] = useState("KR");
  const [postalCode, setPostalCode] = useState("");
  const [address, setAddress] = useState("");
  const [memo, setMemo] = useState("");
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    setIsValid(country === "KR" ? postalCode.length === 5 && address.length > 10 : address.length > 20);
  }, [country, postalCode, address]);

  return (
    <form>
      <select value={country} onChange={(event) => setCountry(event.target.value)}>
        <option value="KR">Korea</option>
        <option value="US">United States</option>
      </select>
      <input value={postalCode} onChange={(event) => setPostalCode(event.target.value)} />
      <input value={address} onChange={(event) => setAddress(event.target.value)} />
      <textarea value={memo} onChange={(event) => setMemo(event.target.value)} />
      <button type="submit" disabled={!isValid}>
        Save shipping
      </button>
    </form>
  );
}
