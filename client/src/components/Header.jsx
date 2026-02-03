// client/src/components/Header.jsx
const Header = ({ onClearChat }) => {
  return (
    <div className="bg-[#008069] p-4 flex items-center justify-between shadow-md z-10 text-white">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#008069] font-bold text-xl">
          🤖
        </div>
        <div>
          <h4 className="font-semibold text-lg">TechShop Support</h4>
          <p className="text-xs opacity-80">Online</p>
        </div>
      </div>

      
    </div>
  );
};

export default Header;