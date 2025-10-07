import { toast } from "react-toastify";
import calendarImg from "../../assets/calendar-icon.png";
const TicketCard = ({ data, ticketsCardInfo }) => {
  const handelCard = (ticketInfo) => {
    ticketsCardInfo(ticketInfo);
    toast(`In-Progress ${ticketInfo.title}`);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-x-6 gap-y-4 mt-3">
      {data.map((ticketInfo) => {
        const {
          customer,
          id,
          title,
          status,
          description,
          priority,
          createdAt,
        } = ticketInfo;
        return (
          <div key={id}>
            <div
              onClick={() => handelCard(ticketInfo)}
              className="bg-white p-4 rounded-[10px] cursor-pointer"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-[18px] font-medium text-[#001931]">
                  {title}
                </h2>
                <button
                  className={`btn border-none rounded-full font-medium text-[#0B5E06] bg-[#B9F8CF] ${
                    status === "In Progress" && "bg-[#F8F3B9] text-[#9C7700]"
                  }`}
                >
                  <span
                    className={`w-5 h-5 bg-[#02A53B] rounded-full ${
                      status === "In Progress" && "bg-[#FEBB0C]"
                    }`}
                  ></span>
                  {status}
                </button>
              </div>
              <p className="text-[#627382] my-3">{description}</p>
              <div className="sm:flex justify-between">
                <div className="flex gap-3 mb-2 sm:mb-0">
                  <p className="cardText">#10{id}</p>
                  <h3
                    className={`text-[14px] ${
                      priority === "HIGH PRIORITY" && "text-[#F83044]"
                    } ${priority === "MEDIUM PRIORITY" && "text-[#FEBB0C]"} ${
                      priority === "LOW PRIORITY" && "text-[#02A53B]"
                    }`}
                  >
                    {priority}
                  </h3>
                </div>
                <div className="flex gap-3">
                  <h3 className="cardText">{customer}</h3>
                  <div className="flex gap-2">
                    <img src={calendarImg} alt="" />
                    <p className="cardText">{createdAt}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TicketCard;
