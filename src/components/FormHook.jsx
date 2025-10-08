import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const FormSchema = Yup.object().shape({
  firstName: Yup.string()
    .required("First name is required")
    .min(2, "First name must be at least 2 characters"),
  lastName: Yup.string()
    .required("Last name is required")
    .min(2, "Last name must be at least 2 characters"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  mobile: Yup.string()
    .required("Mobile number is required")
    .matches(/^\d{6,10}$/, "Number should be 6–10 digits"),
  address: Yup.string().required("Address is required"),
  nativeaddress: Yup.string().required("Native address is required"),
});

const FormHook = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields },
  } = useForm({ resolver: yupResolver(FormSchema) });

  console.log("touchedFields", touchedFields.email);
  const [highlight, setHighlight] = useState("");
  const fields = [
    "firstName",
    "lastName",
    "email",
    "mobile",
    "address",
    "nativeaddress",
  ];

  const handleFocus = (field) => {
    const index = fields.indexOf(field);
    if (index > 0) {
      const prev = fields[index - 1];
      if (!watch(prev)) {
        setHighlight(prev);
      } else {
        setHighlight("");
      }
    }
  };

  const getClass = (name) =>
    `bg-amber-50 text-black p-2 rounded border ${
      highlight === name ? "border-red-500" : "border-transparent"
    }`;

  const onSubmit = (data) => console.log(data);

  return (
    <div className="flex items-center justify-center p-3">
      <form
        className="bg-violet-600 flex flex-col p-6 gap-3 rounded-xl text-white"
        onSubmit={handleSubmit(onSubmit)}
      >
        <label htmlFor="firstName">First name</label>
        <input
          id="firstName"
          placeholder="First name"
          {...register("firstName")}
          onFocus={() => handleFocus("firstName")}
          className={getClass("firstName")}
        />
        {errors.firstName && (
          <p className="text-red-300">{errors.firstName.message}</p>
        )}

        <label htmlFor="lastName">Last name</label>
        <input
          id="lastName"
          placeholder="Last name"
          {...register("lastName")}
          onFocus={() => handleFocus("lastName")}
          className={getClass("lastName")}
        />
        {errors.lastName && (
          <p className="text-red-300">{errors.lastName.message}</p>
        )}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Email"
          {...register("email")}
          onFocus={() => handleFocus("email")}
          className={getClass("email")}
        />
        {errors.email && <p className="text-red-300">{errors.email.message}</p>}

        <label htmlFor="mobile">Mobile no</label>
        <input
          id="mobile"
          type="tel"
          placeholder="Mobile number"
          {...register("mobile")}
          onFocus={() => handleFocus("mobile")}
          className={getClass("mobile")}
        />
        {errors.mobile && (
          <p className="text-red-300">{errors.mobile.message}</p>
        )}

        <label htmlFor="address">Address</label>
        <textarea
          id="address"
          placeholder="Address"
          {...register("address")}
          onFocus={() => handleFocus("address")}
          className={getClass("address")}
        />
        {errors.address && (
          <p className="text-red-300">{errors.address.message}</p>
        )}

        <label htmlFor="nativeaddress">Native Address</label>
        <textarea
          id="nativeaddress"
          placeholder="Native address"
          {...register("nativeaddress")}
          onFocus={() => handleFocus("nativeaddress")}
          className={getClass("nativeaddress")}
        />
        {errors.nativeaddress && (
          <p className="text-red-300">{errors.nativeaddress.message}</p>
        )}

        <input
          type="submit"
          className="bg-red-400 hover:bg-red-800 p-2 mt-3 cursor-pointer"
        />
      </form>
    </div>
  );
};

export default FormHook;
