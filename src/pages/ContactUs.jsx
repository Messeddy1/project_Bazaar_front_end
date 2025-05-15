import { Fragment, useEffect, useState } from "react";
import Banner from "../components/layout/Banner";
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
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/10 to-secondary flex flex-col md:flex-row gap-10 p-8 md:p-20 items-center justify-center">
        {/* Contact Form */}
        <div className="flex-1 order-2 md:order-1 bg-white/90 shadow-2xl rounded-3xl p-10 flex flex-col justify-center border-4 border-primary/30 backdrop-blur-lg animate-fade-in">
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-center mb-8 drop-shadow-lg tracking-wide">
            Contact Us
          </h2>
          <form id="ContactForm" onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-4 border-2 border-primary/30 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/40 bg-white/70 shadow-md transition-all duration-200"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-4 border-2 border-primary/30 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/40 bg-white/70 shadow-md transition-all duration-200"
              required
            />
            <select
              onChange={handleChange}
              className="w-full p-4 border-2 border-primary/30 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/40 bg-white/70 shadow-md transition-all duration-200"
              name="subject"
              required
              value={formData.subject}
            >
              <option value="" disabled>
                Select a Topic
              </option>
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
              className="w-full p-4 border-2 border-primary/30 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/40 bg-white/70 shadow-md h-32 resize-none transition-all duration-200"
              required
            />
            <button
              type="submit"
              className="w-full p-4 bg-gradient-to-r from-primary to-secondary cursor-pointer text-white font-bold rounded-xl shadow-lg hover:scale-105 hover:shadow-secondary/30 transition-all duration-200 text-lg tracking-wider"
            >
              🚀 Send Message
            </button>
          </form>
        </div>

        {/* Image */}
        <div className="flex-1 flex items-center justify-center order-1 md:order-2  animate-float">
          <div className="relative w-full h-100 max-w-lg">
            <div className="absolute -inset-4 bg-gradient-to-tr from-secondary/30 via-primary/40 to-indigo-200 rounded-3xl blur-2xl opacity-60 animate-pulse"></div>
            <img
           
              src="/src/assets/images/vecteezy_male-customer-support-phone-operator-with-headset-working_7620779.jpg"
              alt="Contact Us"
              className="relative rounded-3xl w-full h-full object-cover border-4 border-white shadow-2xl"
            />
            <div className="absolute bottom-4 right-4 bg-white/80 rounded-full px-4 py-2 shadow-lg text-primary font-semibold text-lg flex items-center gap-2">
              <span role="img" aria-label="support">
                💬
              </span>
              We are here!
            </div>
          </div>
        </div>
      </div>
      {/* Animations */}
      <style>
        {`
          .animate-fade-in {
            animation: fadeIn 1.2s cubic-bezier(0.4,0,0.2,1);
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(40px);}
            to { opacity: 1; transform: translateY(0);}
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          @keyframes float {
            0%, 100% { transform: translateY(0);}
            50% { transform: translateY(-16px);}
          }
        `}
      </style>
    </Fragment>
  );
};

export default ContactUs;
