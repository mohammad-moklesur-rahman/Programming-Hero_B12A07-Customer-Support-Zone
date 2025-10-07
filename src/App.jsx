import { Suspense, useState } from "react";
import Card from "./components/Card";
import Navbar from "./components/Navbar";
import Tickets from "./components/Tickets/Tickets";
import { ToastContainer } from "react-toastify";
import Loading from "./components/Loading";
import Footer from "./components/Footer";

const fetchData = async () => {
  const res = await fetch("/data.json");
  return res.json();
};
const dataPromice = fetchData();

function App() {
  const [ticketData, setTicketData] = useState([]);
  const [resolvedCardCount, setResolvedCardCount] = useState(0);

  const ticketsCardInfo = (cardInfo) => {
    const currentTicketData = [...ticketData, cardInfo];
    setTicketData(currentTicketData);
  };

  return (
    <>
      <Navbar />
      <Card ticketData={ticketData} resolvedCardCount={resolvedCardCount} />
      <Suspense fallback={<Loading />}>
        <Tickets
          dataPromice={dataPromice}
          ticketsCardInfo={ticketsCardInfo}
          ticketData={ticketData}
          setTicketData={setTicketData}
          resolvedCardCount={resolvedCardCount}
          setResolvedCardCount={setResolvedCardCount}
        />
      </Suspense>
      <Footer />

      <ToastContainer />
    </>
  );
}

export default App;
