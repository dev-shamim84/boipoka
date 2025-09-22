const Footer = () => {
  return (
    <div>
      <footer className="footer sm:footer-horizontal footer-center bg-base-300 text-base-content p-4">
        <div className="container mx-auto">
          <div className="py-5">
            <p className="text-[18px] text-[#000000]">
              Copyright © {new Date().getFullYear()} - All right reserved by
              ACME Industries Ltd
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
