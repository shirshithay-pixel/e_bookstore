import React from "react";
import { useForm } from "react-hook-form";

function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    console.log("Contact Form Data:", data);

    // simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 700));

    alert("Message sent successfully!");
    reset();
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 dark:bg-slate-900 dark:text-white px-4 py-10">
      <div className="bg-white dark:bg-slate-800 shadow-xl rounded-lg p-8 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-700"
              {...register("name", {
                required: "Name is required",
                minLength: { value: 3, message: "Minimum 3 characters" },
              })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-1">Phone Number</label>
            <input
              type="text"
              placeholder="Enter your phone number"
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-700"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Phone number must be 10 digits",
                },
              })}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-700"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Address */}
          <div>
            <label className="block mb-1">Address</label>
            <input
              type="text"
              placeholder="Enter your address"
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-700"
              {...register("address", {
                required: "Address is required",
                minLength: { value: 5, message: "Enter a valid address" },
              })}
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block mb-1">Message</label>
            <textarea
              placeholder="Enter your message"
              className="w-full px-3 py-2 border rounded-md outline-none h-24 dark:bg-slate-700"
              {...register("message", {
                required: "Message is required",
                minLength: { value: 10, message: "Minimum 10 characters" },
              })}
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 duration-200"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;
