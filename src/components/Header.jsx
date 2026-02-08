const Header = () => {
  return (
    <div className=" w-full h-10 bg-linear-to-b from-black opacity-80 z-50 flex justify-end top-0 fixed  ">
      <span
        className="text-2xl font-serif font-bold px-4 py-4  text-red-600 "
        style={{
          fontFamily: "Sekuya",
          fontWeight: 400,
          fontStyle: "normal",
        }}
      >
        Stream-IT
      </span>
    </div>
  );
};

export default Header;
