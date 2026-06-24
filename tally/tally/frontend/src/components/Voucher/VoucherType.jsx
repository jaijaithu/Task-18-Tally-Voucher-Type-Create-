import { useState, useEffect } from "react";
import Navbar from "../DashboardSection/Navbar";
import { FaTimes } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import config from "../../../utils/config";
// import YesBox from "./YesBox";
// import ListBox from "./ListBox";
// import GstCreateModal from "./GstCreateModal";
// import StateCreateModal from "./StateCreateModal";
import { FaPlus } from "react-icons/fa";
import LedgerCreationSecondary from "./LedgerCreationSecondary";
import { toast } from "react-toastify";
// import VoucherToolbar from "./VoucherToolbar";
// import MoredetailsModal from "./MoredetailsModal";

export default function VoucherType() {
  const location = useLocation()
  const companyName = location.state?.companyName
  console.log('company name', companyName)

  const [exclude, setExclude] = useState([]); 
  const [include, setInclude] = useState([]); 
  const [showMoredetailsModal, setShowMoredetailsModal] = useState(false);

    const [useCls, setUseCls] = useState("No");
    const [allow, setAllow] = useState("Employees");
  const [pReceipt, setPReceipt] = useState("No");
  const [newCls, setNewCls] = useState("");
  const [showClsModal, setShowClsModal] = useState(false);
const handleKeyDown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault(); 
    setShowClsModal(true);
  }
};
  const [status, setStatus] = useState("Active");
  const isInactive = status === "InActive";
  const [state, setState] = useState("+ New State");
  const [states, setStates] = useState([]);
  const [groups, setGroups] = useState([]);
  const [showListModal, setShowListModal] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showGroupIncludeModal, setShowGroupIncludeModal] = useState(false);
  const [showCreateStateModal, setShowCreateStateModal] = useState(false);
  const [regType, setRegType] = useState("Regular");
  const [assesssee, setAssessee] = useState("No");
  const [inun, setInun] = useState("");
  const [pcity, setPcity] = useState("Monthly");
  const [kcess, setKcess] = useState("No");
  const [gusername, setGusername] = useState("");
  const [filing, setFiling] = useState("Not Applicable");
  const [env, setEnv] = useState("No");
  const [envFrom, setEnvFrom] = useState("");
  const [invPlace, setInvPlace] = useState("");
  const [eway, setEway] = useState("No");
  const [ewayFrom, setEwayFrom] = useState("");
  const [ewayApp, setEwayApp] = useState("");
  const [regName, setRegName] = useState("");
  const [createAgain, setCreateAgain] = useState("No");

  {/* 8/1/2026 */}
  const [openLedgerModal, setOpenLedgerModal] = useState(false)
  {/* 8/1/2026 */}

  // 19/01/2026
  const [ledgerListData, setLedgerListData] = useState([])
  const [selectedLedger, setSelectedLedger] = useState('')

  const [showGstCreateModal, setShowGstCreateModal] = useState(false);
 const handleGstSaved = (newItem) => {
  setGstList(prev => [...prev, newItem]); 
  setSelectedGst(newItem.name)
  setShowGstCreateModal(false); 
};
  const [gstList, setGstList] = useState([]);
  const [selectedGst, setSelectedGst] = useState(null);
  const [printVoucher, setPrintVoucher] = useState("No");
  const [pos, setPos] = useState("");
  const [dtitle, setDtitle] = useState("");
  const [bank, setBank] = useState("Not Applicable");
  const [jurisdiction, setJurisdiction] = useState("");
  const [declaration, setDeclaration] = useState("No");
  const [declarationText, setDeclarationText] = useState("We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.");
  const [draftDeclaration, setDraftDeclaration] = useState(declarationText);
const [sidebarOpen, setSidebarOpen] = useState(false);

const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
const [name, setName] = useState("");
const [abbreviation, setAbbreviation] = useState("");
const [activate, setActivate] = useState("No");
const [numbering, setNumbering] = useState("");
const [effective, setEffective] = useState("No");
const [zerovalue, setZerovalue] = useState("No");
const [optional, setOptional] = useState("No");
const [narration, setNarration] = useState("No");
const [provide, setProvide] = useState("No");
const [unused, setUnused] = useState("No");
// const [isYesBoxDisabled, setIsYesBoxDisabled] = useState(false);
const [prevent, setPrevent] = useState("No");
const [whatsApp, setWhatsApp] = useState("No");

const [snumber, setSnumber] = useState(1);
const [width, setWidth] = useState("");
const [prefill, setPrefill] = useState("No");
const [applicableFrom, setApplicableFrom] = useState("");
const [periodicity, setPeriodicity] = useState("Yearly");

const [preFrom, setPreFrom] = useState("");
const [prePart, setPrePart] = useState("");

const [sufFrom, setSufFrom] = useState("");
const [sufPart, setSufPart] = useState("");

const [additional, setAdditional] = useState("No");
const [showNewModal, setShowNewModal] = useState(false);
const [showDeclarationModal, setShowDeclarationModal] = useState(false);
 const resetClsForm = () => {
  setUseCls("No");          // or ""
  setAllow("");             // ListBox
  setExclude([]);            // array
  setInclude([]);            // array
  setLedger("");
  setNewCls("");

  // close related modals
  setShowGroupModal(false);
  setShowGroupIncludeModal(false);
};
const PERIODICITY_OPTIONS = [
  { label: "Daily", value: "Daily" },
  { label: "Weekly", value: "Weekly" },
  { label: "Monthly", value: "Monthly" },
  { label: "Yearly", value: "Yearly" },
  { label: "Never", value: "Never" },
];

const handleOpenNewModal = () => {
  setShowNewModal(true);
};

const handleOpenDeclarationModal = () => {
  setDraftDeclaration(declarationText);
  setShowDeclarationModal(true);
};
const handleCloseDeclarationModal = () => {
  setShowDeclarationModal(false);
};
const handleSaveDeclaration = () => {
  setDeclarationText(draftDeclaration);
  setShowDeclarationModal(false);
};
const handleCancelDeclaration = () => {
  setShowDeclarationModal(false);
};

const handleCloseNewModal = () => {
  setShowNewModal(false);
};
const handleCloseClsModal = () => {
  setShowClsModal(false);
};
const emptyRestartRow = {
  applicableFrom: "",
  startingNumber: "",
  periodicity: "Yearly",
  preFrom :"",
  prePart:"",
  sufFrom:"",
  sufPart:"",
};

const [restartRows, setRestartRows] = useState([]);
const [draftRestartRow, setDraftRestartRow] = useState({
  applicableFrom: new Date().toISOString().slice(0, 10),
  startingNumber: snumber,
  periodicity: "Yearly",

  preFrom: new Date().toISOString().slice(0, 10),
  prePart: "",

  sufFrom: new Date().toISOString().slice(0, 10),
  sufPart: "",
});

const handleSaveNewRow = () => {
  setRestartRows(prev => [...prev, draftRestartRow]);

  setDraftRestartRow({
    ...emptyRestartRow,
    applicableFrom: new Date().toISOString().slice(0, 10),
    preFrom: new Date().toISOString().slice(0, 10),
    sufFrom: new Date().toISOString().slice(0, 10),
  });

  setShowNewModal(false);
};
const handleCancelRow = () => {
  // clear only the draft row
  setSnumber("1"),
  setWidth(""),
  setZerovalue("No"),
  setDraftRestartRow({
    applicableFrom: new Date().toISOString().slice(0, 10),
    startingNumber: "",
    periodicity: "Yearly",
    preFrom: new Date().toISOString().slice(0, 10),
    prePart:"",
    sufFrom: new Date().toISOString().slice(0, 10),
    sufPart:"",
  });

  // close modal
  setShowNewModal(false);
};
const [nbehaviour, setNbehaviour]=useState("")
const [voucherType, setVoucherType] = useState("");
const [ledger, setLedger] = useState("");
const [showVoucherModal, setShowVoucherModal] = useState(false);
const [showLedgerModal, setShowLedgerModal] = useState(false);

const handleOpenVoucherModal = () => setShowVoucherModal(true);
const handleCloseVoucherModal = () => setShowVoucherModal(false);
const handleOpenLedgerModal = () => setShowLedgerModal(true);
const handleCloseLedgerModal = () => setShowLedgerModal(false);

const voucherList = [
  { id: 1, name: "Attendance", abbr: "Attd" },
  { id: 2, name: "Cgst", abbr: "Sale" },
  { id: 3, name: "Contra", abbr: "Ctra" },
  { id: 4, name: "Credit Note", abbr: "C Note" },
  { id: 5, name: "Debit Note", abbr: "d Note" },
  { id: 6, name: "Delivery Note", abbr: "Dely Note" },
  { id: 7, name: "Job Work in Order", abbr: "Job Wrk in Ordr" },
  { id: 8, name: "Job Work Out Order", abbr: "Job Wrk Out Ordr" },
  { id: 9, name: "Journal", abbr: "Jrnl" },
  { id: 10, name: "Material In", abbr: "Mat In" },
  { id: 11, name: "Material Out", abbr: "Mat Out" },
  { id: 12, name: "Memorandum", abbr: "Memo" },
  { id: 13, name: "Payment", abbr: "Pymt" },
  { id: 14, name: "Payroll", abbr: "Pyrl" },
  { id: 15, name: "Physical Stock", abbr: "Phy Stk" },
  { id: 16, name: "Purchase", abbr: "Purc" },
  { id: 17, name: "Purchase Order", abbr: "Purc Ordr" },
  { id: 18, name: "Receipt", abbr: "Rcpt" },
  { id: 19, name: "Receipt Note", abbr: "Rcpt Note" },
  { id: 20, name: "Rejections In", abbr: "Rej In" },
  { id: 21, name: "Rejections Out", abbr: "Rej Out" },
  { id: 22, name: "Reversing Journal", abbr: "Rev Jrnl" },
  { id: 23, name: "Sales", abbr: "Sales" },
  { id: 24, name: "Sales Order", abbr: "Sales Ordr" },
  { id: 25, name: "Stock Journal", abbr: "Stk jrnl" },
];

const [gst, setGst] = useState("Any");
const [showGstModal, setShowGstModal] = useState(false);
const handleOpenGstModal = () => setShowGstModal(true);
const handleCloseGstModal = () => setShowGstModal(false);
const handleCloseGstCreateModal = () => setShowGstCreateModal(false);

const handleClose = () => navigate("/dashboard");
const handleSaveState = async (newStateName) => {
    try {
      const res = await axios.post(`${config.baseurl}add_state/`, {
        name: newStateName,
      });

      // Update local list
      setStates((prev) => [...prev, res.data]);
      setState(res.data.name); // select the newly added state
      setShowCreateStateModal(false);
      setShowListModal(false); // optionally close the drawer
    } catch (err) {
      console.error("Error adding new state:", err);
    }
  };
useEffect(() => {
    const fetchStates = async () => {
      try {
        const res = await axios.get(`${config.baseurl}get_states/`);
        setStates(res.data);
      } catch (err) {
        console.error("Error loading states:", err);
      }
    };

    if (showListModal) {
      fetchStates();
    }
  }, [showListModal]);
useEffect(() => {
  const fetchGroups = async () => {
    try {
      const res = await axios.get(`${config.baseurl}group_list/`);
      setGroups(res.data);
    } catch (err) {
      console.error("Error loading states:", err);
    }
  };

  if (showGroupModal || showGroupIncludeModal) {
    fetchGroups();
  }
}, [showGroupModal, showGroupIncludeModal]);
useEffect(() => {
    // setIsYesBoxDisabled(true);    
  }, []);
useEffect(() => {
  if (showNewModal) {
    setApplicableFrom(new Date().toISOString().slice(0, 10));
    setPreFrom(new Date().toISOString().slice(0, 10));
    setSufFrom(new Date().toISOString().slice(0, 10));
  }
}, [showNewModal]);

useEffect(() => {
  if (showGstCreateModal) {
    setEnvFrom(new Date().toISOString().slice(0, 10));
    setEwayFrom(new Date().toISOString().slice(0, 10));
}
}, [showGstCreateModal]);
useEffect(() => {
  if (voucherType !== "Attendance") {
    setPrintVoucher("No");
  }
}, [voucherType]);
useEffect(() => {
  const fetchGst = async () => {
    try {
      const res = await axios.get(`${config.baseurl}gst_list/`);
      setGstList(res.data);
    } catch (err) {
      console.error("Error fetching GST list:", err);
    }
  };

  if (showGstModal) {
    fetchGst();
  }
}, [showGstModal]);

// 19/01/2026
const fetchLedger = async () => {
  try {
    const res = await axios.get(`${config.baseurl}get_all_ledger/`)
    if (res.status === 200) {
      setLedgerListData(res.data.data)
    } else {
      toast.error ('Failed to fr=etch data')
    }
  } catch(error) {
      console.error('Failed to fetch ledger', error)
      toast.error('Failed to fetch ledger')
  }
}

useEffect(() => {
  fetchLedger()
},[])
console.log('ledgerListData', ledgerListData)

const ledgerList = [
  { id: "na", name: "Not Applicable" },
  { id: "cash", name: "Cash" },
];

// combine static + api ledger
const combinedLedger = [
  ...ledgerList,
  ...(ledgerListData || []),
];
console.log('combinedLedger', combinedLedger)

  return (
    <div className="min-h-full">
      <Navbar toggleSidebar={toggleSidebar} />

      <div className="flex justify-between  ">
<div className="flex flex-col w-full max-w-7xl ">
            {/* heading */}
            <div className="bg-emerald-700 text-white rounded-t-lg border border-gray-200 shadow-sm px-3 sm:px-5 py-3 w-full">
              <div className="flex items-center justify-between w-full">
                <div className="font-medium text-sm sm:text-md">
                  Voucher Type Creation
                </div>
                <button onClick={handleClose} className="hover:text-gray-200">
                  <FaTimes size={18} />
                </button>
              </div>
            </div>
           <div className=" flex-1 rounded-b-lg border border-gray-200 border-t-0 shadow-sm w-full  min-h-[100px]">   
                
                <div className="w-50% border border-gray-300 border-t-0 p-4 flex flex-col sm:flex-row gap-3 ">


      {/* LABELS */}
      <div className="flex flex-col">
        <label className="w-full sm:w-20 text-gray-700 font-semibold text-sm sm:text-base">
          Name
        </label>
      
      </div>

      {/* INPUT */}
   <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 sm:mr-24 border border-gray-300 rounded px-3 py-2 text-sm sm:text-base"
              />
                </div>
     <div className="
  rounded-b-lg border  border-gray-200 border-t-0 shadow-sm w-full  
  text-sm sm:text-base
  grid-cols-1           
  grid                  
  sm:grid-cols-[45%_35%_20%]  
">
  <div className="pl-4 pr-4 border-gray-300 border-r ">
    <div className="text-center p-2 text-gray-700 font-bold  text-sm sm:text-base"> General</div>  
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">

    {/* LABEL */}
    <label className="flex-1 sm:w-80 font-semibold text-sm sm:text-base">
      Select Type of Voucher
    </label>

    {/* INPUT */}
    <input
      type="text"
      value={voucherType}
      readOnly
      onClick={handleOpenVoucherModal}
      className="flex border border-gray-300 rounded px-2 py-1.5 sm:px-3 sm:py-2 font-medium
                 bg-white cursor-pointer hover:bg-gray-50
                 focus:outline-none focus:ring-2 text-sm sm:text-base"
    />
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
          <label className="sm:w-80 font-semibold text-sm sm:text-base">
              Abbreviation
          </label>
          <input
            type="text"
            value={abbreviation}
            onChange={(e) => setAbbreviation(e.target.value)}
            readOnly
            className=" border border-gray-300 rounded px-2 py-1.5 sm:px-3 sm:py-2 font-medium
                 bg-white cursor-pointer hover:bg-gray-50
                 focus:outline-none focus:ring-2  text-sm sm:text-base"
          />
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
              Activate This Voucher Type
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={activate}
                                onChange={setActivate}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
                  <label className=" sm:w-80 font-semibold text-sm sm:text-base">
                    Method of Voucher Numbering 
                  </label>
          
                  {/* <ListBox
  label="Type of Ledger"
  value={numbering}
  onChange={(value) => {
    setNumbering(value);

    // Disable YesBox if numbering is not "Automatic"
    // if (value === "Automatic") {
    //   // Check current nbehaviour
    //   if (nbehaviour === "Retain original vouchers") {
    //     setIsYesBoxDisabled(false);
    //     setUnused("Yes");
    //   } else {
    //     setIsYesBoxDisabled(true);
    //     setUnused("No");
    //   }
    // } else {
    //   setIsYesBoxDisabled(true);
    //   setUnused("No");
    // }
  }}
  options={[
    { label: "Automatic", value: "Automatic" },
    { label:"Automatic(Manual Override)", value: "Automatic(Manual Override)" },
    { label: "Manual", value: "Manual" },
    { label: "Multi-user Auto", value: "Multi-user Auto" },
    { label: "None", value: "None" },
  ]}
/> */}
        </div>
 {numbering === "Automatic" && (

        <div className="pl-5">
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
                  <label className=" sm:w-80 font-semibold text-sm sm:text-base">
                   Numbering behavior on insertion/ deletion 
                  </label>
          
                  {/* <ListBox
                    label="Numbering Behaviour"
                    value={nbehaviour}
 onChange={(value) => {
          setNbehaviour(value);

          // if (numbering === "Automatic" && value === "Retain original vouchers") {
          //   setIsYesBoxDisabled(false);
          //   setUnused("Yes");
          // } else {
          //   setIsYesBoxDisabled(true);
          //   setUnused("No");
          // }
        }}                    options={[
                      { label: "Renumber Voucher", value: "Renumber Voucher" },
                      { label: "Retain original vouchers", value: "Retain original vouchers" },
                    ]}
                  /> */}
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
                Set/Alter additional numbering details
            </label>
            <div
  className="w-full sm:w-60"
  tabIndex={0} // allows div to be focusable
  onKeyDown={(e) => {
    if (e.key === "Enter" && additional === "Yes") {
      handleOpenNewModal(); // your modal opening function
    }
  }}
>
  {/* <YesBox
    value={additional}
    onChange={setAdditional}
    options={[
      { label: "Yes", value: "Yes" },
      { label: "No", value: "No" },
    ]} */}
  {/* /> */}
</div>
        </div>
        </div>
        )}
           {numbering === "Automatic(Manual Override)" && (

        <div className="pl-5">
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
                  <label className=" sm:w-80 font-semibold text-sm sm:text-base">
                  Prevent creating duplicate voucher number
                  </label>
          
  <div className="w-full sm:w-60">
              {/* <YesBox
                                value={prevent}
                                onChange={setPrevent}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>

        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
                Set/Alter additional numbering details
            </label>
            <div
  className="w-full sm:w-60"
  tabIndex={0} // allows div to be focusable
  onKeyDown={(e) => {
    if (e.key === "Enter" && additional === "Yes") {
      handleOpenNewModal(); // your modal opening function
    }
  }}
>
  {/* <YesBox
    value={additional}
    onChange={setAdditional}
    options={[
      { label: "Yes", value: "Yes" },
      { label: "No", value: "No" },
    ]}
  /> */}
</div>
        </div>
        </div>
        )}
           {numbering === "Manual" && (

        <div className="pl-5">
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
                  <label className=" sm:w-80 font-semibold text-sm sm:text-base">
                  Prevent creating duplicate voucher number
                  </label>
          
  <div className="w-full sm:w-60">
              {/* <YesBox
                                value={prevent}
                                onChange={setPrevent}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>

        </div>
       
        </div>
        )}
     {numbering === "Multi-user Auto" && (

        <div className="pl-5">
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
                  <label className=" sm:w-80 font-semibold text-sm sm:text-base">
                   Numbering behavior on insertion/ deletion 
                  </label>
          
                  {/* <ListBox
                    label="Numbering Behaviour"
                    value={nbehaviour}
 onChange={(value) => {
          setNbehaviour(value);

          // if (numbering === "Multi-user Auto" && value === "Retain original vouchers") {
          //   setIsYesBoxDisabled(false);
          //   setUnused("Yes");
          // } else {
          //   setIsYesBoxDisabled(true);
          //   setUnused("No");
          // }
        }}                    options={[
                      { label: "Renumber Voucher", value: "Renumber Voucher" },
                      { label: "Retain original vouchers", value: "Retain original vouchers" },
                    ]}
                  /> */}
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
                Set/Alter additional numbering details
            </label>
            <div
  className="w-full sm:w-60"
  tabIndex={0} // allows div to be focusable
  onKeyDown={(e) => {
    if (e.key === "Enter" && additional === "Yes") {
      handleOpenNewModal(); // your modal opening function
    }
  }}
>
  {/* <YesBox
    value={additional}
    onChange={setAdditional}
    options={[
      { label: "Yes", value: "Yes" },
      { label: "No", value: "No" },
    ]}
  /> */}
</div>
        </div>
        </div>
        )}
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
             {/* <label
    className={`sm:w-80 text-sm sm:text-base ${
      isYesBoxDisabled ? "opacity-60" : ""
    }`}
  >
    Shows unused voucher numbers in transaction for retain original voucher number behavior
  </label> */}
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={unused}
                                onChange={setUnused}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                                  disabled={isYesBoxDisabled}   

                              /> */}
            </div>
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className="sm:w-80 font-semibold text-sm sm:text-base">
               Use effective date of vouchers
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={effective}
                                onChange={setEffective}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className="sm:w-80 font-semibold text-sm sm:text-base">
              Allow zero valued transactions
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={zerovalue}
                                onChange={setZerovalue}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className="sm:w-80 font-semibold text-sm sm:text-base">
                      Make this voucher type as ‘Optional’ by default
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={optional}
                                onChange={setOptional}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className="sm:w-80 font-semibold text-sm sm:text-base">
                Allow narration in voucher
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={narration}
                                onChange={setNarration}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className="sm:w-80 font-semibold text-sm sm:text-base">
                  Provide narrations for each ledger in voucher
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={provide}
                                onChange={setProvide}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className="sm:w-80 font-semibold text-sm sm:text-base">
                WhatsApp voucher after saving
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={whatsApp}
                                onChange={setWhatsApp}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
  </div>
    <div className="pl-4 pr-4 border-gray-300 border-r ">

  <div className=" text-center p-2 text-gray-700 font-bold  text-sm sm:text-base ">Printing</div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
    <label className="sm:w-80 font-semibold text-sm sm:text-base">
      Print Voucher After Saving
    </label>
    <div className="w-full sm:w-60">
      {/* <YesBox
        value={printVoucher}
        onChange={setPrintVoucher}
        options={[
          { label: "Yes", value: "Yes" },
          { label: "No", value: "No" },
        ]}
      /> */}
    </div>
  </div>
<div>
      {voucherType === "Cgst" && (

<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
              Use for POs Invoicing
            </label>
               <input
                type="text"
                value={pos}
                onChange={(e) => setPos(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
    </div> )}
          {(voucherType === "Cgst" || voucherType === "Credit Note" || voucherType === "Debit Note" || voucherType === "Delivery Note" || voucherType === "Job Work in Order" || voucherType === "Job Work Out Order" )&& (

<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
              Default title to print
            </label>
               <input
                type="text"
                value={dtitle}
                onChange={(e) => setDtitle(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
        </div>)}
              {voucherType === "Cgst" && (

<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
              Bank
            </label>
               <input
                type="text"
                value={bank}
                onChange={(e) => setBank(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
          </div>)}
            {voucherType === "Receipt" && (

<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
              Print Formal Receipt After Saving
            </label>
               <input
                type="text"
                value={pReceipt}
                onChange={(e) => setPReceipt(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
          </div>)}
                    {(voucherType === "Cgst" || voucherType === "Credit Note" || voucherType === "Debit Note" || voucherType === "Delivery Note" || voucherType === "Purchase Order" || voucherType === "Material Out" )&& (

<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
              Default Jurisdiction
            </label>
               <input
                type="text"
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
        </div>)}
                  {(voucherType === "Cgst" || voucherType === "Sales" || voucherType === "Purchase Order" ||  voucherType === "Job Work in Order" || voucherType === "Job Work Out Order" )&& (

<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
              Set/Alter Declaration
            </label>
                 <div
  className="w-full sm:w-60"
  tabIndex={0} 
    onKeyDown={(e) => {
    if (e.key === "Enter" && declaration === "Yes") {
      handleOpenDeclarationModal(); 
    }
  }}
>
  {/* <YesBox
    value={declaration}
    onChange={setDeclaration}
    options={[
      { label: "Yes", value: "Yes" },
      { label: "No", value: "No" },
    ]}
  /> */}
</div>
        </div>)}
                  {(voucherType === "Cgst" || voucherType === "Credit Note" || voucherType === "Debit Note" || voucherType === "Delivery Note" || voucherType === "Journal" || voucherType === "Material In" || voucherType === "Payment" || voucherType === "Debit Note" || voucherType === "Purchase" || voucherType === "Receipt Note"|| voucherType === "Material Out" || voucherType === "Purchase Order" || voucherType === "Sales" || voucherType === "Receipt")&& (
<div>
          <div className=" text-center p-2 text-gray-700 font-bold  text-sm sm:text-base ">
            Statutory Details
            </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">

    {/* LABEL */}
            <label className=" sm:w-80 font-semibold text-sm sm:text-base">
      Default GST  Registration
    </label>

    {/* INPUT */}
    <input
      type="text"
      value={selectedGst?.gst_username || ""}
      readOnly
      placeholder="+ Any"
      onClick={handleOpenGstModal}
          className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"

    />
        </div></div>
      )}

    </div>
        
      
     
  </div>
  <div className="pl-4 pr-4 border-gray-300 border-r ">
  <div className=" text-center p-2 text-gray-700 font-bold  text-sm sm:text-base ">
    New Class
  </div>
  <input
  type="text"
  value={newCls}
  onChange={(e) => setNewCls(e.target.value)}
  onKeyDown={handleKeyDown}
  className="h-10 sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm"
/>
</div>
</div>
                
           </div>
             
          </div>
  {/* <VoucherToolbar
            isOpen={sidebarOpen}
            toggleSidebar={toggleSidebar}
            setShowMoredetailsModal={setShowMoredetailsModal}
  /> */}
      </div>


  {showVoucherModal && (
  <div className="fixed inset-0 bg-opacity-40 flex justify-end z-100">

    {/* Drawer Body */}
    <div className="w-80 bg-white h-full shadow-xl p-4 flex flex-col">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          List of Voucher Type
        </h2>

        <button
          onClick={handleCloseVoucherModal}
          className="text-gray-600 hover:text-gray-800"
        >
          <FaTimes size={18} />
        </button>
      </div>

      {/* List */}
      <div className="flex flex-col gap-2 overflow-y-auto">

    {voucherList.length > 0 ? (
          voucherList.map((item) => (
            <div
              key={item.id}
             onClick={() => {
  setVoucherType(item.name);
  setAbbreviation(item.abbr);   // auto-fill abbreviation
  setShowVoucherModal(false);
}}
              className={`p-2 cursor-pointer rounded 
                ${voucherType === item.name
                  ? "bg-emerald-100 text-emerald-800 font-semibold"
                  : "hover:bg-gray-100"
                }`}
            >
              {item.name}
            </div>
          ))
        ) : (
          <div className="text-gray-500 text-sm">No voucher types found</div>
        )}
      </div>

    </div>
  </div>
)}
  {showLedgerModal && (
  <div className="fixed inset-0 bg-opacity-40 flex justify-end z-60">

    {/* Drawer Body */}
    <div className="w-80 bg-white h-full shadow-xl p-4 flex flex-col">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          List of Ledger Accounts
        </h2>

        <button
          onClick={handleCloseLedgerModal}
          className="text-gray-600 hover:text-gray-800"
        >
          <FaTimes size={18} />
        </button>
      </div>
      {/* 8/1/2026 */}
      <button
        className="bg-emerald-600 text-white px-3 py-1 rounded mb-4 hover:bg-emerald-700"
        onClick={() => setOpenLedgerModal(true)}
      >
        Create
      </button>
      {openLedgerModal && (
        <LedgerCreationSecondary
          isOpen={openLedgerModal}
          onClose={() => setOpenLedgerModal(false)}
          companyName={companyName}
          // 19/01/2026
onSave={(ledgerData) => {
  const ledgerDisplayName =
    ledgerData.mailing_name ||
    ledgerData.name ||
    ledgerData.ledger_name ||   // fallback
    "";

  setLedger(ledgerDisplayName);

  // add to list so refresh is not needed
  setLedgerListData(prev => [...prev, ledgerData]);

  setOpenLedgerModal(false);
  setShowLedgerModal(false);
}}
          // 19/01/2026
        />
      )}
      {/* 8/1/2026 */}

      {/* List */}
      <div className="flex flex-col gap-2 overflow-y-auto">



{combinedLedger.length > 0 ? (
  combinedLedger.map((item) => (
    <div
      key={item.id}
      onClick={() => {
        setLedger(item.mailing_name || item.name);
        setShowLedgerModal(false);
      }}
      className="p-2 cursor-pointer rounded hover:bg-gray-100 text-black"
    >
      {item.mailing_name || item.name}
    </div>
  ))
) : (
  <div className="text-gray-500 text-sm">
    No Ledger Accounts Found
  </div>
)}
      </div>

    </div>
  </div>
)}

{showGstModal && (
  <div className="fixed inset-0 bg-opacity-40 flex justify-end z-50">

    {/* Drawer Body */}
    <div className="w-80 bg-white h-full shadow-xl p-4 flex flex-col">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          List of Gst Registration
        </h2>

        <button
          onClick={handleCloseGstModal}
          className="text-gray-600 hover:text-gray-800"
        >
          <FaTimes size={18} />
        </button>
      </div>
     
<button
  className="bg-emerald-600 text-white px-3 py-1 rounded mb-4 hover:bg-emerald-700"

  onClick={(e) => {
    e.stopPropagation();
    setShowGstCreateModal(true);
  }}
>
  Create
</button>

      {/* List */}
      <div className="flex flex-col gap-2 overflow-y-auto">

    {gstList.length > 0 ? (
  gstList.map((item) => (
    <div
      key={item.id}
      onClick={() => {
        setSelectedGst(item);
        setShowGstModal(false);
      }}
      className={`p-2 cursor-pointer rounded
        ${selectedGst?.id === item.id
          ? "bg-emerald-100 text-emerald-800 font-semibold"
          : "hover:bg-gray-100"
        }`}
    >
      <div className="text-sm font-medium">
        {item.gst_username || "Unregistered"}
      </div>
     
    </div>
  ))
) : (
  <div className="text-gray-500 text-sm">No GST found</div>
)}
      </div>

    </div>
  </div>
)}
{showNewModal && (
  <div className="fixed inset-0 bg-black/50 bg-opacity-40 flex justify-center items-center z-50">
    <div className="flex bg-white flex-col w-full max-w-7xl ">
            {/* heading */}
            <div className="rounded-t-lg border border-gray-200  px-3 sm:px-5 py-3 w-full">
              <div className="flex items-center justify-between w-full">
                <div className="font-bold text-gray-700  text-md sm:text-md">
            Voucher Type Creation (Secondary)
                </div>
                <button 
                onClick={handleCloseNewModal}
                className="hover:text-gray-200">
                <FaTimes size={18}/>
                </button>
              </div>
            </div>
           <div className=" flex-1 rounded-b-lg border border-gray-200  border-t-0 shadow-sm w-full min-h-[400px]">   
      <div className="w-50% pl-4 pr-4 pt-4 flex flex-col sm:flex-row gap-3 ">
      {/* LABELS */}
      <div className="flex flex-col">
        <label className="w-full sm:w-80 text-gray-700 font-semibold text-sm sm:text-base">
          Starting Number
        </label>    
      </div>

      {/* INPUT */}
      <input
                type="number"
                value={snumber}
                onChange={(e) => setSnumber(e.target.value)}
                className="h-10 sm:w-20 border border-gray-300 rounded px-3 py-2 text-sm sm:text-base"
              />
                </div>
          <div className="w-50%   pl-4 pr-4 pt-2 flex flex-col sm:flex-row gap-3 ">


      {/* LABELS */}
      <div className="flex flex-col">
        <label className="w-full sm:w-80 text-gray-700 font-semibold text-sm sm:text-base">
          Width of Numerical Part
        </label>
      
      </div>

      {/* INPUT */}
   <input
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="h-10 sm:w-20 border border-gray-300 rounded px-3 py-2 text-sm sm:text-base"
              />
                </div>
          <div className="w-50% border-b border-gray-200 pb-2  pl-4 pr-4 pt-2 flex flex-col sm:flex-row gap-3 ">


      {/* LABELS */}
      <div className="flex flex-col">
        <label className="w-full sm:w-80 text-gray-700 font-semibold text-sm sm:text-base">
    Prefill with Zero
        </label>
      
      </div>

      {/* INPUT */}
 <YesBox
                                value={prefill}
                                onChange={setPrefill}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              />
                </div>
     <div className="
  rounded-b-lg border border-gray-200 border-t-0 shadow-sm w-full min-h-[400px] 
  text-sm sm:text-base
  grid-cols-1           
  grid                  
  sm:grid-cols-[41%_30%_29%]">

  <div className=" border-gray-300 border-r ">
       <div  className="text-center p-4 text-gray-700 font-bold  text-sm sm:text-base"> Restart Numbering
       </div>  
       <table className="w-full  min-h-[50vh] ">
               <thead className="border border-gray-300 border-r-0 border-l-0">
                 <tr>
                   <th className=" px-1 py-1 text-start ">Applicable From</th>
                   <th className="px-1 py-2 text-start sm:min-w-35 ">Starting Number</th>
                   <th className=" px-1 py-1 text-start ">Periodicity</th>
                 </tr>
               </thead>
       
               <tbody>

                {restartRows.map((row, index) => (
    <tr key={index} className="align-top h-10 ">
      <td className="px-3">{row.applicableFrom}</td>
      <td className="px-1">{row.startingNumber}</td>
      <td className="px-1">{row.periodicity}</td>
    </tr>
  ))}
                <tr>
   
                </tr>
     
         <tr className="align-top">
                   
                   <td className=" px-1 py-1 sm:w-10">
                      <input
  type="date"
  value={draftRestartRow.applicableFrom}
            className="h-10 border border-gray-300 rounded px-1 py-2 text-sm sm:text-base w-full"

  onChange={(e) =>
    setDraftRestartRow({
      ...draftRestartRow,
      applicableFrom: e.target.value,
    })
  }
/>
       </td>
                   <td className="px-1 py-1 sm:min-w-30">
      <input
  type="number"
  className="h-10 sm:w-20 border border-gray-300 rounded px-3 py-2 text-sm sm:text-base"

  value={draftRestartRow.startingNumber}
  onChange={(e) =>
    setDraftRestartRow({
      ...draftRestartRow,
      startingNumber: e.target.value,
    })
  }
/>
       </td>
                  
                   <td>
    {/* <ListBox
  label="Periodicity"
  value={draftRestartRow.periodicity}
  onChange={(value) =>
    setDraftRestartRow({
      ...draftRestartRow,
      periodicity: value,
    })
  }
  options={PERIODICITY_OPTIONS}
/> */}
                    </td>
                     
       
               </tr> 
       
               </tbody>
        </table>
    </div>
    <div className=" border-gray-300 border-r ">
          <div className="p-4 text-center  text-gray-700 font-bold  text-sm sm:text-base">Prefix Details
          </div>
          <table className="w-full table-fixed min-h-[50vh]">
  <thead className="border border-gray-300 border-r-0 border-l-0">
    <tr>
      <th className="px-1 py-1 text-start w-1/2">Applicable From</th>
      <th className="px-1 py-2 text-start w-1/2">Particulars</th>
    </tr>
  </thead>

  <tbody>
             {restartRows.map((row, index) => (
    <tr key={index} className="align-top h-10 ">
    
      <td className="px-1">{row.preFrom}</td>
      <td className="px-1">{row.prePart}</td>

    </tr>
  ))}
    <tr className="align-top">
      <td className="px-1 py-1">
        <input
  type="date"
  value={draftRestartRow.preFrom}
  className="h-10 border border-gray-300 rounded px-1 py-2 text-sm sm:text-base w-full"

  onChange={(e) =>
    setDraftRestartRow({
      ...draftRestartRow,
      preFrom: e.target.value,
    })
  }
/>
      </td>

      <td className="px-1 py-1">
      <input
  type="text"
  value={draftRestartRow.prePart}
  className="h-10 border border-gray-300 rounded px-3 py-2 text-sm sm:text-base w-full"
  onChange={(e) =>
    setDraftRestartRow({
      ...draftRestartRow,
      prePart: e.target.value,
    })
  }
/>
      </td>

    </tr>
  </tbody>
      </table>
    </div>
    <div>
       <div className="p-4 text-center  text-gray-700 font-bold  text-sm sm:text-base">Suffix Details
       </div>
       <table className="w-full table-fixed min-h-[50vh]">
  <thead className="border border-gray-300 border-r-0 border-l-0">
    <tr>
      <th className="px-1 py-1 text-start w-1/2">Applicable From</th>
      <th className="px-1 py-2 text-start w-1/2">Particulars</th>
    </tr>
  </thead>

  <tbody>
             {restartRows.map((row, index) => (
    <tr key={index} className="align-top h-10 ">
       <td className="px-1">{row.sufFrom}</td>
      <td className="px-1">{row.sufPart}</td>

    </tr>
  ))}
    <tr className="align-top">
      <td className="px-1 py-1">
        <input
  type="date"
            className="h-10 border border-gray-300 rounded px-1 py-2 text-sm sm:text-base w-full"

  value={draftRestartRow.sufFrom}
  onChange={(e) =>
    setDraftRestartRow({
      ...draftRestartRow,
      sufFrom: e.target.value,
    })
  }
/>
      </td>

      <td className="px-1 py-1">

<input
  type="text"
  value={draftRestartRow.sufPart}
  className="h-10 border border-gray-300 rounded px-3 py-2 text-sm sm:text-base w-full"
  onChange={(e) =>
    setDraftRestartRow({
      ...draftRestartRow,
      sufPart: e.target.value,
    })
  }
/>

      </td>
          </tr>
        </tbody>
      </table>
    </div>
</div>
                 <div className="flex justify-end gap-3 px-3 sm:px-6 py-3">
               <button
  type="button"
  onClick={handleCancelRow}
  className="bg-gray-300 hover:bg-gray-400 px-4 py-1.5 rounded"
>
  Cancel
</button>
               <button
  type="button"
  onClick={handleSaveNewRow}
  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded"
>
  Save
</button>
              </div>
           </div>
             
          </div>
  </div>
)}
{showDeclarationModal && (
  <div className="fixed inset-0 bg-black/50 bg-opacity-40 flex justify-center items-center z-50">
    <div className="flex bg-white flex-col w-full max-w-xl ">
            {/* heading */}
            <div className="rounded-t-lg border border-gray-200  px-3 sm:px-5 py-3 w-full">
              <div className="flex items-center justify-between w-full">
                <div className="font-bold text-gray-700  text-md sm:text-md">
                Declaration
                </div>
                <button 
        onClick={handleCloseDeclarationModal}
                className="hover:text-gray-200">
                  <FaTimes size={18} />
                </button>
              </div>
            </div>

           <div className="p-4 flex-1 rounded-b-lg border border-gray-200  border-t-0 shadow-sm w-full min-h-[200px]">   
     <textarea
  value={draftDeclaration}
  onChange={(e) => setDraftDeclaration(e.target.value)}
  rows={6}
  className="w-full bg-blue-50 border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base resize-none focus:ring-2 focus:ring-emerald-500"
/>
              
           </div>
               <div className="flex justify-end gap-3 px-3 sm:px-6 py-3">
            <button
  type="button"
  onClick={handleCancelDeclaration}
  className="bg-gray-300 hover:bg-gray-400 px-4 py-1.5 rounded"
>
  Cancel
</button>

<button
  type="button"
  onClick={handleSaveDeclaration}
  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded"
>
  Save
</button>
              </div>
          </div>
  </div>
)}
{showGstCreateModal && (
<div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-3">
<div className="flex bg-white flex-col w-full max-w-7xl max-h-[99vh] text-xs sm:text-sm">
            {/* heading */}
            <div className="rounded-t-lg border border-gray-200  px-3 sm:px-5 py-3 w-full">
              <div className="flex items-center justify-between w-full">
                <div className="font-bold text-gray-700  text-md sm:text-sm">
              GST Details
                </div>
                <button 
                onClick={handleCloseGstCreateModal}
                className="hover:text-gray-200">
                <FaTimes size={18}/>
                </button>
              </div>
            </div>
            
           <div className="flex-1 overflow-y-auto rounded-b-lg border border-gray-200 border-t-0 shadow-sm   min-h-[100px]">                   
      <div className="flex mt-1 pb-1 flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full  border border-gray-200 border-t-0 ">
      {/* LABELS */}
      <div className="flex flex-col">
      <label className="pl-4 sm:w-90 pt-3 font-semibold text-sm sm:text-sm">
          Registration Status
      </label>     
      </div>
                {/* <ListBox
  label="Registration Status"
  value={status}
  onChange={(value) => {
    setStatus(value);
  }}
  options={[
    { label: "Active", value: "Active" },
    { label: "InActive", value: "InActive" },
  ]}
/> */}
      </div>
     
  <div className="
   border  border-gray-200 border-t-0  w-full  
  text-xs sm:text-sm
  grid grid-cols-1 lg:grid-cols-2
">
  <div className="pl-4 pr-4 border-gray-300 border-r pb-1 ">
    <label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
></label>
    <div className={ `text-gray-700 font-bold  text-sm sm:text-base underline mt-1 mb-1 ${ isInactive ? "opacity-60" : ""}`}> GST Registration Details</div>  
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>    State
  </label>
  <input
    type="text"
    value={state}
    onClick={() => setShowListModal(true)}
    readOnly
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"

  />
          </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">              
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>                      Registration Type        
                  </label>
          
                  {/* <ListBox
  label="Registration Type"
  value={regType}
  onChange={(value) => {
    setRegType(value);
  }} */}
  {/* options={[
    { label: "Regular", value: "Regular" },
    { label: "Composition", value: "Composition" },
    { label: "Regular-SEZ", value: "Regular-SEZ" },
  ]}
/> */}
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">           
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>            Assessee of Other Territory
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={assesssee}
                                onChange={setAssessee}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">            
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>              GSTIN/UIN
            </label>
               <input
                type="text"
                value={inun}
                onChange={(e) => setInun(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">               
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>                      Periodicity of GSTR-1        
                  </label>
          
                  {/* <ListBox
  label="Periodicity"
  value={pcity}
  onChange={(value) => {
    setPcity(value);
  }} */}
  {/* options={[
    { label: "Monthly", value: "Monthly" },
    { label: "Quarterly", value: "Quarterly" },
  ]}
/> */}
        </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">           
  <label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>
              Kerala Flood Cess applicable
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={kcess}
                                onChange={setKcess}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>

            <div className={ `text-gray-700 font-bold  text-sm sm:text-base underline mt-1 mb-1 ${ isInactive ? "opacity-60" : ""}`}>Connected GST Details</div>  

<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">       
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>              GST Username
            </label>
               <input
                type="text"
                value={gusername}
                onChange={(e) => setGusername(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
        </div>
<div 
className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full">       
  <label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>
                          Mode of Filing
                  </label>
          
                  {/* <ListBox
  label="Mode of Files"
  value={filing}
  onChange={(value) => {
    setFiling(value);
  }} */}
  {/* options={[
    { label: "Not Applicable", value: "Not Applicable" },
    { label: "DSC", value: "DSC" },
    { label: "EVC", value: "EVC" },
  ]}
/> */}
        </div>
       <div className={ `text-gray-700 font-bold  text-sm sm:text-base underline mt-1 mb-1 ${ isInactive ? "opacity-60" : ""}`}> e-Invoice Details</div>  
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full">
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>
                    e-Invoicing applicable
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={env}
                                onChange={setEnv}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
          {env === "Yes" && (
            <div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>
          Applicable From
        </label>
          <input
            type="date"
            value={envFrom}
            onChange={(e) => setEnvFrom(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
          />
      </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>              Invoice bill from place
            </label>
               <input
                type="text"
                value={invPlace}
                onChange={(e) => setInvPlace(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
        </div>
        </div>
    )}
  </div>
    <div className="pl-4 pr-4 border-gray-300  ">

  <div className={ `text-gray-700 font-bold  text-sm sm:text-base underline mt-1 mb-1 ${ isInactive ? "opacity-60" : ""}`}>e-Way Bill Details</div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>                    e-Way Bill applicable
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={eway}
                                onChange={setEway}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
          {eway === "Yes" && (
            <div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>          Applicable From
        </label>
          <input
            type="date"
            value={ewayFrom}
            onChange={(e) => setEwayFrom(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
          />
      </div>
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>              Applicable for Intrastate
            </label>
               <input
                type="text"
                value={ewayApp}
                onChange={(e) => setEwayApp(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
        </div>
        </div>
    )}
  </div>
     </div>


    <div className="w-50%  border border-gray-300 border-t-0 p-1 sm:pl-4 gap-3 ">
      {/* LABELS */}
    <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
<label
  className={`sm:w-85 font-semibold text-sm ${
    isInactive ? "opacity-60" : ""
  }`}
>                      Registration Name
            </label>
               <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
    className="h-10  sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm sm:text-sm"
              />
        </div>
    <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className=" sm:w-85 font-semibold text-sm sm:text-sm">
Create another GST Registration for the
Company               </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={createAgain}
                                onChange={setCreateAgain}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
        </div>
      
 
      </div>
          <div className="flex justify-end gap-3  sm:px-6 py-3  border-t border-gray-200 ">
               <button
  type="button"
  onClick={handleCloseGstCreateModal}
  className="bg-gray-300 hover:bg-gray-400 px-4 py-1.5 rounded"
>
  Cancel
</button>
               <button
  type="button"
  onClick={handleSaveNewRow}
  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded"
>
  Save
</button>
  </div>       
           </div>
             
          </div>
  </div>
)}
 
 {showListModal && (
  <div className="fixed top-0 right-0 z-50 w-80 h-full bg-white shadow-lg overflow-auto p-4 flex flex-col">
    {/* Close Button */}
    <button
      onClick={() => setShowListModal(false)}
      className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
    >
      ✕
    </button>

    {/* Modal Title */}
    <h3 className="font-semibold mb-3 text-gray-800">List of States</h3>

    {/* New State Button at Top of List */}
  <button
  onClick={() => setShowCreateStateModal(true)}
  className="flex justify-end items-center w-full text-green-600 hover:text-green-800 font-medium px-3 py-2 rounded mb-2 hover:bg-green-100 transition gap-1"
>
  <FaPlus />
  <span>New State</span>
</button>

    {/* State List */}
    <div className="flex-1 overflow-y-auto space-y-2">
      {states.map((item) => (
        <div
          key={item.id}
          onClick={() => {
            setState(item.name);
            setShowListModal(false);
          }}
          className={`p-2 cursor-pointer rounded hover:bg-gray-200 ${
            state === item.name
              ? "bg-emerald-100 text-emerald-800 font-semibold"
              : ""
          }`}
        >
          {item.name}
        </div>
      ))}
    </div>
  </div>
)}
{showClsModal && (
<div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-3">
<div className="flex bg-white flex-col w-full max-w-4xl h-[83vh] text-xs sm:text-sm">
            {/* heading */}
            <div className="rounded-t-lg border border-gray-200  px-3 sm:px-5 py-3 w-full">
              <div className="flex items-center justify-center w-full">
                <div className="font-bold text-gray-700  text-md sm:text-lg underline">
               Class : {newCls}
                </div>
                
              </div>
            </div>
           <div className="flex-1 overflow-y-auto rounded-b-lg border border-gray-200 border-t-0 shadow-sm   min-h-[100px]">   
                


<div className="pl-4 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">           
   <label className="sm:w-110 font-semibold text-sm sm:text-sm">
        Use Classes for Cost Centres or Employee based on bank allocation :
            </label>
            <div className="w-full sm:w-60">
              {/* <YesBox
                                value={useCls}
                                onChange={setUseCls}
                                options={[
                                  { label: "Yes", value: "Yes" },
                                  { label: "No", value: "No" },
                                ]}
                              /> */}
            </div>
</div>  
             {useCls === "Yes" && (

      <div className="pl-4 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">              
      <label className=" sm:w-45 font-semibold text-sm sm:text-sm">
                    Allow Section of :
                  </label>
          
                  <ListBox
  // label="Allowed For"
  // value={allow}
  // onChange={(value) => {
  //   setAllow(value);
  // }}
  options={[
    { label: "Both", value: "Both" },
    { label: "CostCentres", value: "CostCentres" },
    { label: "Employees", value: "Employees" },
  ]}
/>
        </div> )}
     <div className="
   border  border-gray-200   w-full  
  text-xs sm:text-sm
  grid grid-cols-1 lg:grid-cols-2
">
  <div className=" border-gray-300 border-r pb-1 sm:min-h-[50vh] ">
<div className="p-2 text-gray-700 font-bold text-sm sm:text-base  mt-1 mb-1 border-b border-gray-300 ">
 Exclude these Groups
</div>
   <div className="pl-4"
onClick={() => {
  setShowGroupModal(true);
  setShowGroupIncludeModal(false);
}}>
  {exclude.length === 0 && (
    <input
      type="text"
      readOnly
      className="h-10 mb-2 sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm"
    />
  )}

  {exclude.map((group) => (
    <div
      key={group.id}
    >
      <input
        type="text"
        readOnly
        value={group.name}
      className="h-10 mb-2 sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm"
      />
    </div>
  ))}
</div>
  </div>
  <div className="border-gray-300 sm:min-h-[50vh] ">

<div className="p-2 text-gray-700 font-bold text-sm sm:text-base  mt-1 mb-1 border-b border-gray-300 ">
    Include these Groups
    </div>

     <div className="pl-4"
onClick={() => {
  setShowGroupModal(false);
  setShowGroupIncludeModal(true);
}}>
  {include.length === 0 && (
    <input
      type="text"
      readOnly
      className="h-10 mb-2 sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm"
    />
  )}

  {include.map((group) => (
    <div
      key={group.id}
    >
      <input
        type="text"
        readOnly
        value={group.name}
      className="h-10 mb-2 sm:w-55 border border-gray-300 rounded px-3 py-2 text-sm"
      />
    </div>
  ))}
</div>
  </div>
</div>
<div className="w-50%  border border-gray-300 border-t-0 p-1 sm:pl-4 gap-3 ">
      {/* LABELS */}
<div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 w-full mb-1">
            <label className="sm:w-48 font-semibold text-sm sm:text-sm">
                      Ledger Name :
            </label>
              <input
      type="text"
      value={ledger}
      readOnly
      onClick={handleOpenLedgerModal}
      className="flex border border-gray-300 rounded px-2 py-1.5 sm:px-3 sm:py-2 font-medium
                 bg-white cursor-pointer hover:bg-gray-50
                  text-sm sm:text-base"
    />  
        </div>
   
 
      </div>
          <div className="flex justify-end gap-3  sm:px-6 py-3  border-t border-gray-200 ">
               <button
  type="button"
 onClick={() => {
    resetClsForm();
    handleCloseClsModal();
  }}  className="bg-gray-300 hover:bg-gray-400 px-4 py-1.5 rounded"
>
  Cancel
</button>
               <button
  type="button"
  onClick={handleCloseClsModal}
  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded"
>
  Save
</button>
  </div>       
           </div>
             
          </div>
  </div>
)}
 {showGroupModal && (
  <div className="fixed top-0 right-0 z-50 w-80 h-full bg-white shadow-lg overflow-auto p-4 flex flex-col">
    {/* Close Button */}
    <button
      onClick={() => setShowGroupModal(false)}
      className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
    >
      ✕
    </button>

    {/* Modal Title */}
    <h3 className="font-semibold mb-3 text-gray-800">List of Groups</h3>


    <div className="flex-1 overflow-y-auto space-y-2">
      {groups.map((item) => (
        <div
          key={item.id}
          onClick={() => {
    setExclude((prev) => {
    const exists = prev.some((g) => g.id === item.id);

    if (exists) {
      // remove
      return prev.filter((g) => g.id !== item.id);
    } else {
      // add
      return [...prev, item];
    }
  });
}}
          className={`p-2 cursor-pointer rounded hover:bg-gray-200 ${
  exclude.some((g) => g.id === item.id)
    ? "bg-emerald-100 text-emerald-800 font-semibold"
    : ""
}`}
        >
          {item.name}
        </div>
      ))}
    </div>
  </div>
)}
 {showGroupIncludeModal && (
  <div className="fixed top-0 right-0 z-50 w-80 h-full bg-white shadow-lg overflow-auto p-4 flex flex-col">
    {/* Close Button */}
    <button
      onClick={() => setShowGroupIncludeModal(false)}
      className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
    >
      ✕
    </button>

    {/* Modal Title */}
    <h3 className="font-semibold mb-3 text-gray-800">List of Groups</h3>


    <div className="flex-1 overflow-y-auto space-y-2">
      {groups.map((item) => (
        <div
          key={item.id}
          onClick={() => {
    setInclude((prev) => {
    const exists = prev.some((g) => g.id === item.id);

    if (exists) {
      // remove
      return prev.filter((g) => g.id !== item.id);
    } else {
      // add
      return [...prev, item];
    }
  });
}}
          className={`p-2 cursor-pointer rounded hover:bg-gray-200 ${
  include.some((g) => g.id === item.id)
    ? "bg-emerald-100 text-emerald-800 font-semibold"
    : ""
}`}
        >
          {item.name}
        </div>
      ))}
    </div>
  </div>
)}
      {/* Add New State Modal */}
      {/* <StateCreateModal
        show={showCreateStateModal}
        onClose={() => setShowCreateStateModal(false)}
        onSaved={handleSaveState}
      /> */}
       {showMoredetailsModal && (
              <MoredetailsModal
                onClose={() => setShowMoredetailsModal(false)} 
                voucherType={voucherType}
                name={name}
                abbreviation={abbreviation}
                numbering={numbering}
                unused={unused}
                additional={additional}
                nbehaviour={nbehaviour}
                prevent={prevent}
                effective={effective}
                zerovalue={zerovalue}
                optional={optional}
                narration={narration}
                provide={provide}   
                printVoucher={printVoucher}
                newCls={newCls}
                handleOpenVoucherModal={handleOpenVoucherModal}
                onSaveName={(vname) => setName(vname)}   
                onSaveAbbreviation={(vabbreviation) => setAbbreviation(vabbreviation)}   
           onSaveNumbering={(vnumbering, vunused,vadditional,vnbehaviour, vprevent,isBoxDisabled) => {
            setNumbering(vnumbering);
            setUnused(vunused);
            setAdditional(vadditional);
            setNbehaviour(vnbehaviour);
            setPrevent(vprevent);
            // setIsYesBoxDisabled(isBoxDisabled);
          }}
          // isYesBoxDisabled={isYesBoxDisabled}
          onSaveEffective={(veffective) => setEffective(veffective)}
          onSaveZero={(vzerovalue) => setZerovalue(vzerovalue)}
          onSaveOptional={(voptional) => setOptional(voptional)}
          onSaveNarration={(vnarration) => setNarration(vnarration)}
          onSavePrinting={(printing) => setPrintVoucher(printing)}
          onSaveLnarration={(lnarration) => setProvide(lnarration)}
          onSaveVclass={(vclass) => setNewCls(vclass)}
          
          />
        )}
    </div>
  );
}
