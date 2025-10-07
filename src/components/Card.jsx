const Card = ({ ticketData, resolvedCardCount }) => {
  return (
    <div className="bg-[#F5F5F5]">
      <div className="container mx-auto ">
        <div className="py-20 flex flex-col gap-6 md:flex-row md:justify-between mx-4 md:mx-0">
          <div className="card bg-linear-to-r from-[#632EE3] from-0% to-[#9F62F2] to-100% h-50 w-full">
            <div className="cardImg1 flex justify-center items-center">
              <div className="text-center">
                <h3 className="text-2xl text-white">In-Progress</h3>
                <h2 className="text-6xl font-semibold text-white">
                  {ticketData.length}
                </h2>
              </div>
            </div>
          </div>
          <div className="card bg-linear-to-r from-[#54CF68] from-0% to-[#00827A] to-100% h-50 w-full">
            <div className="cardImg1 flex justify-center items-center">
              <div className="text-center">
                <h3 className="text-2xl text-white">Resolved</h3>
                <h2 className="text-6xl font-semibold text-white">
                  {resolvedCardCount}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
