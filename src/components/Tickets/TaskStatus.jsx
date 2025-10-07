import { toast } from "react-toastify";

const TaskStatus = ({
  ticketData,
  resolvedTaskData,
  resolvedCardCount,
  setResolvedCardCount,
}) => {
  const handelResolveTask = (resolvedTask) => {
    resolvedTaskData(resolvedTask);
    setResolvedCardCount(resolvedCardCount + 1);
    toast(`Completed ${resolvedTask.title}`);
  };
  return (
    <>
      <div className="mt-2">
        <p className={`text-[#627382] ${ticketData.length !== 0 && "hidden"}`}>
          Select a ticket to add to Task Status
        </p>
        {ticketData.map((taskData, index) => {
          return (
            <div key={index}>
              <div className="card bg-white p-4 mb-3">
                <h2>{taskData.title}</h2>
                <button
                  onClick={() => handelResolveTask(taskData)}
                  className="btn mt-3 text-white font-semibold bg-[#02A53B]"
                >
                  Complete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default TaskStatus;
