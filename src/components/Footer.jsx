import React from 'react';

const Footer = () => {
  return (
    <div className="h-auto px-6 py-8 flex flex-col md:flex-row justify-between items-start md:items-center shadow-gray-800 shadow-sm dark:shadow-gray-500 gap-6 md:gap-0 bg-white dark:bg-gray-900">
  <h1 className="text-[2.5rem] md:text-[3rem] font-bold text-blue-500 font-sans">
    <span className="text-black dark:text-white">Super</span>Devs
  </h1>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full md:w-[60%]">
    <ul className="list-none">
      <li className="py-2 font-semibold text-black dark:text-white font-sans text-xl md:text-2xl">Resources</li>
      <li className="py-2 font-medium text-gray-500 dark:text-gray-300 font-sans">Home</li>
      <li className="py-2 font-medium text-gray-500 dark:text-gray-300 font-sans">About</li>
      <li className="py-2 font-medium text-gray-500 dark:text-gray-300 font-sans">Contact Us</li>
    </ul>

    <ul className="list-none">
      <li className="py-2 font-semibold text-black dark:text-white font-sans text-xl md:text-2xl">Follow Us</li>
      <li className="py-2 font-medium text-gray-500 dark:text-gray-300 font-sans">LinkedIn</li>
      <li className="py-2 font-medium text-gray-500 dark:text-gray-300 font-sans">X</li>
      <li className="py-2 font-medium text-gray-500 dark:text-gray-300 font-sans">GitHub</li>
    </ul>

    <ul className="list-none">
      <li className="py-2 font-semibold text-black dark:text-white font-sans text-xl md:text-2xl">Legal</li>
      <li className="py-2 font-medium text-gray-500 dark:text-gray-300 font-sans">Privacy Policy</li>
      <li className="py-2 font-medium text-gray-500 dark:text-gray-300 font-sans">Terms & Conditions</li>
    </ul>
  </div>
</div>

  
  );
};

export default Footer;
