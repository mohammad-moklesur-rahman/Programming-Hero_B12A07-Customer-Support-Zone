const ResolvedTask = ({ resolvedTaskInfo }) => {
  return (
    <>
      <div className="mt-2">
        <p
          className={`text-[#627382] ${
            resolvedTaskInfo.length !== 0 && "hidden"
          }`}
        >
          No resolved tasks yet.
        </p>
        {resolvedTaskInfo.map((reslovedData, index) => {
          return (
            <div key={index}>
              <div className="card bg-[#E0E7FF] p-4 mb-3">
                <h2 className="text-[18px] font-medium text-[#001931]">
                  {reslovedData.title}
                </h2>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ResolvedTask;
