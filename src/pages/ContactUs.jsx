import { Fragment, useEffect, useState } from "react";
import Banner from "../components/layout/Banner";
import { lazy } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ContactUs = () => {
  useEffect(() => {
    document.title = "Contact Us - BAZAAR";
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACK_END_API}/api/contact`,
        formData
      );
      if (res.status === 200) {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
        document.getElementById("ContactForm").reset();
      }
    } catch (error) {
      toast.error("Error sending message, please try again later.");
    }
  };

  return (
    <Fragment>
      <Banner />
      <div className="p-12 flex flex-col md:flex-row gap-6">
        {/* نموذج الاتصال */}
        <div className="flex-1 order-2 md:order-1 bg-white shadow-2xl rounded-lg p-6 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-primary text-center mb-4">
            Contact Us
          </h2>
          <form id="ContactForm" onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <select
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              name="subject"
            >
              <option selected>Select a Topic</option>
              <option value="General Inquiry">General Inquiry</option>
              <option value="Sales Enquiry">Sales Enquiry</option>
              <option value="Feedback">Feedback</option>
              <option value="Complaint">Complaint</option>
              <option value="Other">Other</option>
            </select>
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary h-28"
              required
            />
            <button
              type="submit"
              className="w-full p-3 bg-primary cursor-pointer text-white font-semibold rounded-md hover:bg-third transition duration-200"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* صورة */}
        <div className="flex-1 flex items-center justify-center order-1 md:order-2 shadow-2xl">
          <img
            onLoad={lazy}
            src="/src/assets/images/vecteezy_male-customer-support-phone-operator-with-headset-working_7620779.jpg"
            alt="Contact Us"
            className="rounded-lg w-full h-full object-cover"
          />
        </div>
      </div>
    </Fragment>
  );
};

export default ContactUs;
