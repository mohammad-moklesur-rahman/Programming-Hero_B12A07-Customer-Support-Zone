import { use, useEffect, useState } from "react";
import TicketCard from "./TicketCard";
import TaskStatus from "./TaskStatus";
import ResolvedTask from "./ResolvedTask";

const Tickets = ({
  dataPromice,
  ticketsCardInfo,
  ticketData,
  setTicketData,
  resolvedCardCount,
  setResolvedCardCount,
}) => {
  const datas = use(dataPromice);
  const [resolvedTaskInfo, setResolvedTaskInfo] = useState([]);
  const [data, setData] = useState([]);

  const currentData = [...data, ...datas];
  useEffect(() => {
    setData(currentData);
  }, []);

  const resolvedTaskData = (resolvedData) => {
    const currentResolvedData = [...resolvedTaskInfo, resolvedData];
    setResolvedTaskInfo(currentResolvedData);
    const filteredData = data.filter((fData) => fData.id !== resolvedData.id);
    setData(filteredData);
    const filteredTaskData = ticketData.filter(
      (fTaskData) => fTaskData.id !== resolvedData.id
    );
    setTicketData(filteredTaskData);
  };

  return (
    <div className="bg-[#F5F5F5]">
      <div className="container mx-auto pb-20">
        <div className="grid md:grid-cols-12 gap-6 mx-4 md:mx-0">
          <div className="md:col-span-9">
            <h2 className="ticketTitle">Customer Tickets</h2>
            <TicketCard data={data} ticketsCardInfo={ticketsCardInfo} />
          </div>
          <div className="md:col-span-3">
            <div>
              <h2 className="ticketTitle">Task Status</h2>
              <TaskStatus
                ticketData={ticketData}
                resolvedTaskData={resolvedTaskData}
                resolvedCardCount={resolvedCardCount}
                setResolvedCardCount={setResolvedCardCount}
              />
            </div>
            <div className="mt-6">
              <h2 className="ticketTitle">Resolved Task</h2>
              <ResolvedTask resolvedTaskInfo={resolvedTaskInfo} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
