import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import { MdOutlineClose } from 'react-icons/md'
import ListOfGroup from './ListOfGroup'
import CreateCountryModal from './CreateCountryModal'
import { FaPlus } from 'react-icons/fa'
import { toast } from 'react-toastify'
import config from '../../../utils/config'
import CreateStateModal from './CreateStateModal'
import ListofClassification from './ListofClassification'
import BankDetailsModal from './BankDetailsModal'
import GSTDetailsModal from './GSTDetailsModal'
import SlabGstRate from './SlabGstRate'
import { createPortal } from 'react-dom';

export default function LedgerCreationSecondary({ isOpen, onClose, companyName, onSave }) {

  console.log('company name', companyName)

  const triggerRef = useRef(null)
  const group_under = {
    'Bank Accounts': {
      parent: 'Current Assets',
      showBank: true,
      showStatutory:false
    },

    'Bank OCC A/c': {
      parent: 'Loans (Liabilities)',
      showBank: true,
      showStatutory:false
    },

    'Bank OD A/c': {
      parent: 'Loans (Liabilities)',
      showBank: true,
      showStatutory:false
    },

    'Cash-in-Hand': {
      parent: 'Current Assets',
      showBank: false,
      showStatutory:false
    },

    'Deposits (Asset)': {
      parent: 'Current Assets',
      showBank: false,
      showStatutory:false
    },

    'Duties & Taxes': {
      parent: 'Current Liabilities',
      showBank: false,
      showStatutory:false
    },

    'Reserves & Surplus': {
      parent: 'Capital Account',
      showBank: false,
      showStatutory:false
    },

    'Retained Earnings': {
      parent: 'Capital Account',
      showBank: false,
      showStatutory:false
    },

    'Stock in Hand': {
      parent: 'Current Assets',
      showBank: false,
      showStatutory:false
    },

    'Sundry Creditors': {
      parent: 'Current Liabilities',
      showBank: false,
      showStatutory:false
    },

    'Sundry Debtors': {
      parent: 'Current Assets',
      showBank: false,
      showStatutory:false
    },

    'Current Assets': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Current Liabilities': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Direct Expenses': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Direct Incomes': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Expenses (Direct)': {
      parent: 'Direct Expenses',
      showBank: false,
      showStatutory:true
    },

    'Expenses (Indirect)': {
      parent: 'Indirect Expenses',
      showBank: false,
      showStatutory:true
    },

    'Indirect Expenses': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Fixed Assets': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Income (Direct)': {
      parent: 'Direct Income',
      showBank: false,
      showStatutory:true
    },

    'Income (Indirect)': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Indirect Income': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Investments': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Loans & Advances (Asset)': {
      parent: 'Current Assets',
      showBank: false,
      showStatutory:false
    },

    'Loans(Liability)': {
      parent: '',
      showBank: false,
      showStatutory:false
    },

    'Unsecured Loan': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Sales Accounts': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Purchase Accounts': {
      parent: '',
      showBank: false,
      showStatutory:true
    },

    'Provisions': {
      parent: '',
      showBank: false,
      showStatutory:true
    }, 

    'Misc. Expenses (ASSET)': {
      parent: '',
      showBank: false,
      showStatutory:true
    }, 
    // 
  }

  const HSN_RULES = {
    'As per Company/Stock Group': {
      showClassification: false,
      enableHSN: false,
      hideAll: false
    },
    'Specify Details Here': {
      showClassification: false,
      enableHSN: true,
      hideAll: false
    },
    'Use GST Classification': {
      showClassification: true,
      enableHSN: false,
      hideAll: false
    },
    'Specify in Voucher': {
      showClassification: false,
      enableHSN: false,
      hideAll: true
    }
  }

  const GST_RULES = {
    'As per Company/Stock Group': {
      showGSTClassification: false,
      enableGST: false,
      hideAll: false
    },
    'Specify Details Here': {
      showGSTClassification: false,
      enableGST: true,
      hideAll: false
    },
    'Use GST Classification': {
      showGSTClassification: true,
      enableGST: false,
      hideAll: false
    },
    'Specify in Voucher': {
      showGSTClassification: false,
      enableGST: false,
      hideAll: true
    },
    'Specify Slab Based': {
      showGSTClassification: false,
      enableGST: false,
      hideAll: true
    }
  }

  const TAXABILITY_OPTIONS = [
    'Exempt',
    'Nil Rated',
    'Non GST',
    'Taxable'
  ]

  const REG_TYPES = [
    'Unknown',
    'Regular',
    'Composition',
    'Unregistered/Consumer',
    'Goverment entity/TDS',
    'Regular-SEZ',
    'Regular-Deemed Exporter',
    'Regular-Exports (EOU)',
    'E-Commerce Operator',
    'E-Input service Distributor',
    'Embassy/UN Body',
    'Non Resident TaxPayer',
  ]

  const [showCountryModal, setShowCountryModal] = useState(false)  
  const [showStateModal, setShowStateModal] = useState(false)  
  const [showUnderList, setShowUnderList] = useState(false)
  const [showStateList, setShowStateList] = useState(false)
  const [showCountryList, setShowCountryList] = useState(false)
  const [showBankDetails, setShowBankDetails] = useState(false)
  const [showClassification, setShowClassification] = useState(false)
  const [showGSTClassification, setShowGSTClassification] = useState(false)
  const [errors, setErrors] = useState({})
  const [warnings, setWarnings] = useState({})
  const [countries, setCountries] = useState({})
  const [states, setStates] = useState({})
  const [company, setCompany] = useState({})
  const [showMoreHSN, setShowMoreHSN] = useState(false)
  const [showMoreGST, setShowMoreGST] = useState(false)
  const [showMoreRegType, setShowMoreRegType] = useState(false)
  const [openGSTDetails, setOpenGSTDetails] = useState(false)
  const [openHSN, setOpenHSN] = useState(false)
  const [openGST, setOpenGST] = useState(false)
  const [openSlabGST, setOpenSlabGST] = useState(false)
  const [openRegType, setOpenRegType] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    under: 'Capital Account',
    group_id: null,
    parent_group: '',
    address: '',
    state: 'Not Applicable',
    country: 'Not Applicable',
    pincode: '',
    provide_bank_details: 'No',
    od_limit:'',
    account_number:'',
    ifsc_code:'',
    swft_code:'',
    account_holder_name:'',
    bank_name:'',
    branch:'',
    pan_it_no: '',
    registration_type: 'Regular',
    gstin_uin: '',
    alter_gst_details: 'No',
    type_of_ledger:'Not Applicable',
    rounding_method: 'Downward Rounding',
    rounding_limit: '',
    assessable_value:'Not Applicable',
    appropriate_to:'Goods',
    method_of_calculation:'',
    gst_applicability:'Not Applicable',
    hsn_source:'As per Company/Stock Group',
    hsn_code:'',
    hsn_description:'',
    hsn_classification:'',
    hsn_classification_id:'',
    gst_rate_source:'As per Company/Stock Group',
    gst_classification:'',
    gst_classification_id:'',
    taxability_type:'',
    gst_rate:'',
    type_of_supply:'Goods' ,
  })

  const selectedGroup = group_under[formData.under]
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/

  useEffect(() => {
    if (
      selectedGroup?.showBank === true &&
      companyName &&
      !formData.account_holder_name
    ) {
      setFormData(prev => ({
        ...prev,
        account_holder_name: companyName,
      }));
    }
  }, [selectedGroup, companyName, formData.account_holder_name]);

  useEffect(() => {
    if (formData.taxability_type !== 'Taxable') {
      updateField('gst_rate', '')
    }
  }, [formData.taxability_type])


  if (!isOpen) return null

  const hsnConfig = HSN_RULES[formData.hsn_source] || HSN_RULES['As per Company/Stock Group']
  const gstConfig = GST_RULES[formData.gst_rate_source] || GST_RULES['As per Company/Stock Group']
  const regTypeConfig = REG_TYPES[formData.registration_type] || REG_TYPES['Regular']

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const fetchCountries = async () => {
    try {
      const res = await axios.get(`${config.baseurl}get_country_list/`)
      if (res.status === 200){
        setCountries(res.data.data)
      } else {
        toast.error('Failed to fetch countries')
      }
    }catch(error){
      console.error('Failed to fetch countries', error)
      toast.error('Failed to fetch countries')
    }
  }

  const fetchStates = async () => {
    try {
      const res = await axios.get(`${config.baseurl}get_states_list/`)
      if (res.status === 200){
        setStates(res.data.data)
      } else {
        toast.error('Failed to fetch states')
      }
    }catch(error){
      console.error('Failed to fetch states', error)
      toast.error('Failed to fetch states')
    }
  }

  const fetchCompany = async () => {
    try{
      const res = await axios.get(`${config.baseurl}get_all_company/`)
      if (res.status === 200) {
        setCompany(res.data.data)
      } else {
        toast.error('Failed to fetch company')
      }
    } catch(error){
      console.error('Failed to fetch company', error)
      toast.error('Failed to fetch company')
    }
  }

  useEffect(() => {
    fetchCountries()
    fetchStates()
    fetchCompany()
  },[])

  useEffect(() => {
    if (formData.provide_bank_details === 'Yes') {
      setShowBankDetails(true)
    } else {
      setShowBankDetails(false)
    }
  }, [formData.provide_bank_details])

  useEffect(() => {
    if (!selectedGroup?.showBank) {
      setErrors({})
      setFormData(prev => ({
        ...prev,
        account_number: '',
        ifsc_code: '',
        swft_code: '',
        bank_name: '',
        branch: '',
        account_holder_name: '',
        od_limit: '',
      }))
    }
  }, [formData.under])

  useEffect(() => {
    if (formData.assessable_value !== 'gst') {
      updateField('appropriate_to','')
      updateField('method_of_calculation','')
    }
  },[formData.assessable_value])
  

  const handleGstKeyDown = (e) => {
    if (e.key === 'Enter' && formData.alter_gst_details === 'Yes') {
      e.preventDefault()
      setOpenGSTDetails(true)
    }
  }

  const bankDetailsValidation = () => {
    const newErrors = {}
    const newWarnings = {}

    if (selectedGroup?.showBank) {

      // BLOCKING: Account Number
      if (formData.account_number) {
        if (!/^\d+$/.test(formData.account_number)) {
          newErrors.account_number = 'Account number must contain only digits'
        } else if (
          formData.account_number.length < 9 ||
          formData.account_number.length > 18
        ) {
          newErrors.account_number = 'Account number must be 9–18 digits'
        }
      }

      // WARNING ONLY: IFSC
      if (formData.ifsc_code) {
        const ifsc = formData.ifsc_code.trim().toUpperCase()
        const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/

        if (!ifscRegex.test(ifsc)) {
          newWarnings.ifsc_code = 'Invalid IFSC code format'
        }
      }
    }

    setErrors(newErrors)
    setWarnings(newWarnings)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      toast.error('Ledger name is required')
      return
    }
    if (!formData.group_id) {
      toast.error('Please select an Under')
      return
    }
    if (formData.pan_it_no && !panRegex.test(formData.pan_it_no)) {
      toast.error('Invalid PAN Number')
      return
    }

    if (selectedGroup?.showBank) {
      const isValid = bankDetailsValidation()
      if (!isValid) {
        toast.error('Please fill required bank details')
        return
      }
    }

    const payload = {
      mailing_name: formData.name,
      under: formData.group_id,
      ledger_type: formData.type_of_ledger || null,
      mailing_address: formData.address || null,
      mailing_state: formData.state?.id || null,
      mailing_country: formData.country?.id || null,
      mailing_pincode: formData.pincode || null,
      provide_bank_details: formData.provide_bank_details === 'Yes',
      pan_it_no: formData.pan_it_no || null,
      registration_type: formData.registration_type || null,
      gst_in: formData.gstin_uin || null,
      alter_gst_details: formData.alter_gst_details === 'Yes',
      hsn_source: formData.hsn_source || null,
      hsn_code: formData.hsn_code || null,
      hsn_classification: formData.hsn_classification_id || null,
      gst_rate_source: formData.gst_rate_source || null,
      gst_classification: formData.gst_classification_id || null,
      gst_rate: formData.gst_rate || null,
      od_limit: formData.od_limit || null,
      account_holder_name:formData.account_holder_name || null,
      account_number:formData.account_number || null,
      ifsc_code:formData.ifsc_code || null,
      swft_code:formData.swft_code || null,
      bank_name:formData.bank_name || null,
      branch:formData.branch || null,
      assessable_value:formData.assessable_value || null,
      appropriate_to:formData.appropriate_to || null,
      method_of_calculation:formData.method_of_calculation || null,
      gst_applicability:formData.gst_applicability || null,
    }

    try {
      const res = await axios.post(`${config.baseurl}create_ledgers/`, payload)

      if(res.status === 201) {
        toast.success('Ledger Created Sucessfully')
        onSave(res.data)
        onClose()
      }
    } catch(error) {
      console.error('Failed to save the data:',error)
      toast.error('Failed to create ledger')
    }
  }

  const canEditGST = gstConfig.enableGST && formData.gst_rate_source === 'Specify Details Here'
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white w-[96%] max-w-7xl rounded-2xl shadow-2xl max-h-[90vh] flex flex-col overflow-y-auto">

        {/* ================= Header ================= */}
        <div className="flex justify-between items-center bg-emerald-700 px-6 py-4 text-white">
          <h2 className="text-xl font-semibold tracking-wide">
            Ledger Creation (Secondary)
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition"
          >
            <MdOutlineClose size={22} />
          </button>
        </div>

        {/* ================= Body ================= */}
        <div className="p-6 space-y-6 flex-1 overflow-y-auto">

          {/* Ledger Name */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              Ledger Name
            </label>
            <input
              type="text"
              placeholder="Enter ledger name"
              value={formData.name}
              onChange={(e) =>
                setFormData(prev => ({ ...prev, name: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm
                         focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          {/* ================= Two Column Layout ================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 border rounded-xl overflow-hidden">

            {/* ================= LEFT PANEL ================= */}
            <div className="bg-gray-50 p-6 border-r space-y-6">
              <h3 className="text-sm font-semibold text-gray-700 border-b pb-2 uppercase">
                Account Details
              </h3>

              {/* Under */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Under
                </label>
                <div
                  className="flex flex-col justify-between border border-gray-300 rounded-lg px-4 py-2.5 bg-white cursor-pointer hover:border-emerald-500 transition"
                  onClick={() => setShowUnderList(true)}
                >
                  <span className="text-sm flex flex-row gap-2 mb-1">
                    {formData.under} 
                  </span>
                  <span className="text-sm flex flex-row gap-2 mb-1">
                    {formData.parent_group && (
                      <p className='text-xs'>
                        ({formData.parent_group})
                      </p>
                    )}

                  </span>
                </div>

                {/* ================= Bank Details Section ================= */}
                {selectedGroup?.showBank && (
                  <section>

                    {/* OD Limit ONLY for OCC & OD */}
                    {(formData.under === 'Bank OCC A/c' || formData.under === 'Bank OD A/c') && (
                      <div className="mb-4">
                        <label className="block text-sm mb-1">OD Limit</label>
                        <input
                          className="w-full border rounded-lg px-4 py-2.5 text-sm"
                          value={formData.od_limit}
                          onChange={e => updateField('od_limit', e.target.value)}
                        />
                      </div>
                    )}

                    {/* Bank Details */}
                    <h3 className="text-sm font-semibold border-b pb-2 mb-4 mt-4">
                      Bank Details
                    </h3>

                    <div className="grid grid-cols-2 gap-4">

                      <div>
                        <label className="block text-sm mb-1">A/c Holder Name</label>
                        <input
                          className="w-full border rounded-lg px-4 py-2.5 text-sm"
                          value={formData.account_holder_name}
                          onChange={e => updateField('account_holder_name', e.target.value)}
                        />
                      </div>

                      <div>
                        <label className="block text-sm mb-1">Account Number</label>
                        <input
                          type="text"
                          inputMode="numeric"
                          className={`w-full border rounded-lg px-4 py-2.5 text-sm ${
                            errors.account_number ? 'border-red-500' : ''
                          }`}
                          value={formData.account_number}
                          onChange={e =>
                            updateField('account_number', e.target.value.replace(/\D/g, ''))
                          }
                        />
                      </div>

                      <div>
                        <label className="block text-sm mb-1">IFSC Code</label>

                        <input
                          maxLength={11}
                          className={`w-full border rounded-lg px-4 py-2.5 text-sm
                            ${errors.ifsc_code ? 'border-red-500' : ''}
                            ${!errors.ifsc_code && warnings.ifsc_code ? 'border-yellow-400' : ''}
                          `}
                          value={formData.ifsc_code}
                          onChange={e =>
                            updateField(
                              'ifsc_code',
                              e.target.value.toUpperCase().trim()
                            )
                          }
                        />

                        {/* ⚠️ WARNING MESSAGE */}
                        {warnings.ifsc_code && (
                          <p className="text-yellow-600 text-xs mt-1">
                            {warnings.ifsc_code}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm mb-1">SWFT Code</label>
                        <input
                          className="w-full border rounded-lg px-4 py-2.5 text-sm"
                          value={formData.swft_code}
                          onChange={e => updateField('swft_code', e.target.value)}
                        />
                      </div>

                      <div>
                        <label className="block text-sm mb-1">Bank Name</label>
                        <input
                          className="w-full border rounded-lg px-4 py-2.5 text-sm"
                          value={formData.bank_name}
                          onChange={e => updateField('bank_name', e.target.value)}
                        />
                      </div>

                      <div>
                        <label className="block text-sm mb-1">Branch</label>
                        <input
                          className="w-full border rounded-lg px-4 py-2.5 text-sm"
                          value={formData.branch}
                          onChange={e => updateField('branch', e.target.value)}
                        />
                      </div>

                    </div>
                  </section>
                )}

                {/* ================= Statutary Details Section ================= */}
                {selectedGroup?.showStatutory && (
                  <section>

                    {/* Type of ledger */}
                    {(formData.under === 'Direct Expenses' || formData.under === 'Direct Income' || formData.under === 'Indirect Expenses' || 
                      formData.under === 'Expenses (Direct)' || formData.under === 'Expenses (Indirect)' || formData.under === 'Income (Direct)' 
                      || formData.under === 'Income (Indirect)' || formData.under === 'Indirect Income' || formData.under === 'Investments' || 
                      formData.under === 'Unsecured Loan' || formData.under === 'Sales Account' || formData.under === 'Purchase Account'  || 
                      formData.under === 'Provisions' || formData.under === 'Misc. Expenses (ASSET)') && (
                      <div className="mb-4">
                        <label className="block text-sm mb-1">Type of Ledger</label>
                        <select
                          className="w-full border rounded-lg px-4 py-2.5 text-sm"
                          value={formData.type_of_ledger}
                          onChange={e => updateField('type_of_ledger', e.target.value)}
                        >
                          <option value="not applicable">Not Applicable</option>
                          <option value="discount">Discount</option>
                          <option value="invoice rounding">Invoice Rounding</option>
                        </select>
                      </div>
                    )}

                    {/* Rounded */}
                    {formData.type_of_ledger === 'invoice rounding' && (
                      <section className='mt-6 border rounded-lg p-4 bg-white'>
                        <div className="mb-4">
                          <label className="block text-sm mb-1">Rounding Method</label>
                          <select
                            className="w-full border rounded-lg px-4 py-2.5 text-sm"
                            value={formData.rounding_method}
                            onChange={e => updateField('rounding_method', e.target.value)}
                          >
                            <option value="">Select Rounding Method</option>
                            <optgroup className='mb-2' label="List of Rounding Method">
                              <option value="Downward Rounding">Downward Rounding</option>
                              <option value="Normal Rounding">Normal Rounding</option>
                              <option value="Upward Rounding">Upward Rounding</option>
                            </optgroup>
                          </select>
                        </div>

                        {/* Rounding limit */}
                        <div>
                          <label className="block text-sm mb-1">Rounding Limit</label>
                          <input
                            type="number"
                            step="0.01"
                            placeholder="Enter rounding limit"
                            className='w-full border rounded-lg px-4 py-2.5 text-sm'
                            value={formData.rounding_limit}
                            onChange={(e) => updateField('rounding_limit', e.target.value)}
                          />
                        </div>

                      </section>
                    )}

                    {/* Statutory Details */}
                    <h3 className="text-sm font-semibold border-b pb-2 mb-4 mt-4">
                      Statutory Details
                    </h3>

                    <div>
                      <label className="block text-sm mb-1">Include in Assessable Value Calculation</label>
                      <select
                        className="w-full border rounded-lg px-4 py-2.5 text-sm"
                        value={formData.assessable_value}
                        onChange={e => updateField('assessable_value', e.target.value)}
                      >
                        <optgroup className='mb-2' label="Duty/Tax Type">
                          <option value="Not Applicable">Not Applicable</option>
                          <option value="GST">GST</option>
                        </optgroup>
                      </select>
                    </div>

                    {/* Assessable Value Calculation */}
                    {formData.assessable_value === 'GST' && (
                      <section className='mt-6 border rounded-lg p-4 bg-white'>
                        <div className="mb-4">
                          <label className="block text-sm mb-1">Appropriate to</label>
                          <select
                            className="w-full border rounded-lg px-4 py-2.5 text-sm"
                            value={formData.appropriate_to}
                            onChange={e => updateField('appropriate_to', e.target.value)}
                          >
                            <optgroup className='mb-2' label="List of Options">
                              <option value="Goods">Goods</option>
                              <option value="Goods & Services">Goods & Services</option>
                              <option value="Services">Services</option>
                            </optgroup>
                          </select>
                        </div>

                        {/* Method of Calculation */}
                        <div>
                          <label className="block text-sm mb-1">Method of Calculation</label>
                          <select
                            className="w-full border rounded-lg px-4 py-2.5 text-sm"
                            value={formData.method_of_calculation}
                            onChange={e => updateField('method_of_calculation', e.target.value)}
                          >
                            <optgroup className='mb-2' label="Method of Calculation">
                              <option value="Based on Quantity">Based on Quantity</option>
                              <option value="Based on Value">Based on Value</option>
                            </optgroup>
                          </select>
                        </div>

                      </section>
                    )}

                    {/* GST Applicability */}
                    <div className='mb-2'>
                      <label className="block text-sm mb-1">GST Applicability</label>
                      <select
                        className="w-full border rounded-lg px-4 py-2.5 text-sm"
                        value={formData.gst_applicability}
                        onChange={e => updateField('gst_applicability', e.target.value)}
                      >
                        <optgroup className='mb-2' label="GST Applicability">
                          <option value="Not Applicable">Not Applicable</option>
                          <option value="Applicable">Applicable</option>
                        </optgroup>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {/* ================= GST rate Details ================= */}
                        <div className="col-span-2 bg-white border rounded-xl p-5">
                          <h4 className="text-sm font-semibold text-gray-700 border-b pb-2 mb-4">
                            HSN/SAC & Related Details
                          </h4>

                          <div className="relative">
                            <label className="block text-sm mb-1">HSN/SAC Details</label>
                            <div
                              className="w-full border rounded-lg px-4 py-2.5 bg-white text-sm
                                        cursor-pointer flex justify-between items-center"
                              onClick={() => setOpenHSN(prev => !prev)}
                            >
                              {formData.hsn_source}
                              <span className="text-xs">▼</span>
                            </div>

                            {/* Dropdown */}
                            {openHSN && (
                              <>
                                <div 
                                  className='fixed inset-0 z-40 bg-black/30 md:hidden'
                                  onClick={() => setOpenHSN(false)}
                                />
                                {/* Action Panel */}
                                <div 
                                  className='z-50 bg-white shadow-xl border rounded-xl w-full max-w-sm fixed bottom-4 left-1/2 -translate-x-1/2 
                                  md:absolute md:bottom-auto md:left-full md:top-0 md:ml-3 md:translate-x-0'
                                >
                                  <div className='px-4 py-2 border-b flex justify-between items-center'>
                                    <h3 className='text-sm font-semibold'>List of Action</h3>
                                    <button
                                      className='md:hidden text-lg text-red-500'
                                      onClick={() => setOpenHSN(false)}
                                    >
                                      &times;
                                    </button>
                                  </div>

                                  <ul className='text-sm py-1'>
                                    <li
                                      className='px-4 py-2 text-xs font-medium text-emerald-500 cursor-pointer border-b hover:bg-emerald-50'
                                      onClick={() => setShowMoreHSN(prev => !prev)}
                                    >
                                      {showMoreHSN ? 'Show Less' : 'Show More'}
                                    </li>
                                    {[
                                      'As per Company/Stock Group',
                                      'Specify Details Here',
                                      'Use GST Classification',
                                    ].map(option => (
                                      <li
                                        key={option}
                                        className="px-4 py-2 hover:bg-emerald-100 cursor-pointer"
                                        onClick={() => {
                                          updateField('hsn_source', option)
                                          setOpenHSN(false)
                                        }}
                                      >
                                        {option}
                                      </li>
                                    ))}

                                    {showMoreHSN && (
                                      <>
                                        <li
                                          className="px-4 py-2 cursor-pointer hover:bg-emerald-100"
                                          onClick={() => {
                                            updateField('hsn_source', 'Specify in Voucher')
                                            setOpenHSN(false)
                                          }}
                                        >
                                          Specify in Voucher
                                        </li>
                                      </>
                                    )}
                                  </ul>
                                </div>
                              </>
                            )}
                          </div>


                          {/*HSN/SCA GST Classification */}
                          {hsnConfig.showClassification && (
                            <div className="mt-4">
                              <label className="block text-sm mb-1">
                                GST Classification
                              </label>
                              <input
                                type='text'
                                className="w-full border rounded-lg px-4 py-2.5 text-sm"
                                placeholder="Search or enter GST classification"
                                value={formData.hsn_classification || ''}
                                readOnly
                                onClick={() => setShowClassification(true)}
                              />
                            </div>
                          )}

                          {/* HSN Fields */}
                          {!hsnConfig.hideAll && (
                            <div className="grid grid-cols-2 gap-4 mt-4">
                              <div>
                                <label className="block text-sm mb-1">HSN Code</label>
                                <input
                                  className={`w-full border rounded-lg px-4 py-2.5 text-sm
                                    ${!hsnConfig.enableHSN && 'bg-gray-100 cursor-not-allowed'}`}
                                  disabled={!hsnConfig.enableHSN}
                                  value={formData.hsn_code || ''}
                                  onChange={e =>
                                    updateField('hsn_code', e.target.value)
                                  }
                                />
                              </div>

                              <div>
                                <label className="block text-sm mb-1">HSN Description</label>
                                <input
                                  className={`w-full border rounded-lg px-4 py-2.5 text-sm
                                    ${!hsnConfig.enableHSN && 'bg-gray-100 cursor-not-allowed'}`}
                                  disabled={!hsnConfig.enableHSN}
                                  value={formData.hsn_description || ''}
                                  onChange={e =>
                                    updateField('hsn_description', e.target.value)
                                  }
                                />
                              </div>
                            </div>
                          )}
                        </div>


                        {/* ================= GST RATE Details ================= */}
                        <div className="col-span-2 bg-white border rounded-xl p-5">
                          <h4 className="text-sm font-semibold text-gray-700 border-b pb-2 mb-4">
                            GST Rate & Related Details
                          </h4>


                          <div className="relative">
                            <label className="block text-sm mb-1">GST Rate Details</label>

                            <div
                              className="w-full border rounded-lg px-4 py-2.5 bg-white text-sm
                                        cursor-pointer flex justify-between items-center"
                              onClick={() => setOpenGST(true)}
                            >
                              {formData.gst_rate_source}
                              <span className="text-xs">▼</span>
                            </div>

                            {/* Dropdown */}
                            {openGST && (
                              <>
                                {/* BACKDROP (mobile only) */}
                                <div
                                  className="fixed inset-0 z-40 bg-black/30 md:hidden"
                                  onClick={() => setOpenGST(false)}
                                />

                                {/* ACTION PANEL */}
                                <div
                                  className="
                                    z-50 bg-white shadow-xl border rounded-xl
                                    w-full max-w-sm

                                    fixed bottom-4 left-1/2 -translate-x-1/2
                                    md:absolute md:bottom-auto md:left-full md:top-0 md:ml-3 md:translate-x-0
                                  "
                                >
                                  {/* HEADER */}
                                  <div className="px-4 py-2 border-b flex justify-between items-center">
                                    <h3 className="text-sm font-semibold">List of Action</h3>
                                    <button
                                      className="md:hidden text-lg text-red-500"
                                      onClick={() => setOpenGST(false)}
                                    >
                                      ×
                                    </button>
                                  </div>

                                  {/* OPTIONS */}
                                  <ul className="text-sm py-1">
                                    <li
                                      className='px-4 py-2 text-xs font-medium text-emerald-500 cursor-pointer border-b hover:bg-emerald-50'
                                      onClick={() => setShowMoreGST(prev => !prev)}
                                    >
                                      {showMoreGST ? 'Show less' : 'Show more'}
                                    </li>
                                    {[
                                      'As per Company/Stock Group',
                                      'Specify Details Here',
                                      'Use GST Classification',
                                    ].map(option => (
                                      <li
                                        key={option}
                                        className="px-4 py-2 cursor-pointer hover:bg-emerald-100"
                                        onClick={() => {
                                          updateField('gst_rate_source', option)
                                          setOpenGST(false)

                                          if (option === 'Specify Slab Based') {
                                            setOpenSlabGST(true)
                                          }
                                        }}
                                      >
                                        {option}
                                      </li>
                                    ))}

                                    {/* Extra */}
                                    {showMoreGST && (
                                      <>
                                        <li
                                          className="px-4 py-2 cursor-pointer hover:bg-emerald-100"
                                          onClick={() => {
                                            updateField('gst_rate_source', 'Specify in Voucher')
                                            setOpenGST(false)
                                          }}
                                        >
                                          Specify in Voucher
                                        </li>

                                        <li
                                          className="px-4 py-2 cursor-pointer hover:bg-emerald-100"
                                          onClick={() => {
                                            updateField('gst_rate_source', 'Specify Slab Based')
                                            setOpenGST(false)
                                            setOpenSlabGST(true)
                                          }}
                                        >
                                          Specify Slab Based
                                        </li>
                                      </>
                                    )}
                                  </ul>
                                </div>
                              </>
                            )}
                          </div>


                          {/* GST Classification */}
                          {gstConfig.showGSTClassification && (
                            <div className="mt-4">
                              <label className="block text-sm mb-1">
                                GST Classification
                              </label>
                              <input
                                type='text'
                                className="w-full border rounded-lg px-4 py-2.5 text-sm"
                                placeholder="Search or enter GST classification"
                                value={formData.gst_classification || ''}
                                readOnly
                                onClick={() => setShowGSTClassification(true)}
                              />
                            </div>
                          )}

                          {/* HSN Fields */}
                          {!gstConfig.hideAll && (
                            <div className="grid grid-cols-2 gap-4 mt-4">
                              <div>
                                <label className="block text-sm mb-1">Taxability</label>
                                <select
                                  className={`w-full border rounded-lg px-4 py-2.5 text-sm
                                    ${!gstConfig.enableGST && 'bg-gray-100 cursor-not-allowed'}`}
                                  disabled={!gstConfig.enableGST}
                                  value={formData.taxability_type}
                                  onChange={(e) =>
                                    updateField('taxability_type', e.target.value)
                                  }
                                >
                                  <option value="">Select Taxability</option>
                                  {TAXABILITY_OPTIONS.map(opt => (
                                    <option key={opt} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <label className="block text-sm mb-1">GST Rate</label>
                                <input
                                  type="text"
                                  className={`w-full border rounded-lg px-4 py-2.5 text-sm
                                    ${
                                      !gstConfig.enableGST || formData.taxability_type !== 'Taxable'
                                        ? 'bg-gray-100 cursor-not-allowed'
                                        : ''
                                    }`}
                                  disabled={
                                    !gstConfig.enableGST ||
                                    formData.taxability_type !== 'Taxable'
                                  }
                                  value={formData.gst_rate || ''}
                                  onChange={(e) =>
                                    updateField('gst_rate', e.target.value)
                                  }
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        <div>
                          <section className='mt-6 border rounded-lg p-4 bg-white'>
                            <div className="mb-4">
                              <label className="block text-sm mb-1">Type of Supply</label>
                              <select
                                className="w-full border rounded-lg px-4 py-2.5 text-sm"
                                value={formData.type_of_supply}
                                onChange={e => updateField('type_of_supply', e.target.value)}
                              >
                                <optgroup className='mb-2' label="Type of Supply">
                                  <option value="capital_goods">Capital Goods</option>
                                  <option value="goods">Goods</option>
                                  <option value="services">Services</option>
                                </optgroup>
                              </select>
                            </div>

                            {/* Rounding limit */}
                            <div>
                              <label className="block text-sm mb-1">Rounding Limit</label>
                              <input
                                type="number"
                                step="0.01"
                                placeholder="Enter rounding limit"
                                className='w-full border rounded-lg px-4 py-2.5 text-sm'
                                value={formData.rounding_limit}
                                onChange={(e) => updateField('rounding_limit', e.target.value)}
                              />
                            </div>
                          </section>
                        </div>

                    </div>
                  </section>
                )}
              </div>
            </div>

            {/* ================= RIGHT PANEL ================= */}
            <div className="bg-gray-50 p-6 space-y-6">

              {/* Mailing Details */}
              <section>
                <h3 className="text-sm font-semibold text-gray-700 border-b pb-2 mb-4">
                  Mailing Details
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">Name</label>
                    <input
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm
                                 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      value={formData.name}
                      onChange={e =>
                        setFormData(prev => ({ ...prev, name: e.target.value }))
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1">Address</label>
                    <textarea
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm
                                 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      value={formData.address}
                      onChange={e =>
                        setFormData(prev => ({ ...prev, address: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                    {/* ---------- LABEL ---------- */}
                    <label className="block text-sm mb-1 font-medium">States</label>

                    {/* ---------- SELECT BOX ---------- */}
                    <div
                      ref={triggerRef}
                      className="border border-gray-300 rounded-lg px-4 py-2.5 bg-white cursor-pointer text-sm
                                flex justify-between items-center"
                      onClick={() => setShowStateList(true)}
                    >
                      {formData.state?.name || "Select State"}
                      <FaPlus className="text-xs text-emerald-700" />
                    </div>

                    {/* ---------- DROPDOWN / MODAL ---------- */}
                    {showStateList && (
                      <div
                        className="absolute top-full mt-2 right-0 sm:left-0 z-50"
                        onClick={() => setShowStateList(false)}
                      >
                        <div
                          className="bg-white w-64 sm:c-80 max-h-96 rounded-xl shadow-xl border overflow-y-auto"
                          onClick={e => e.stopPropagation()}
                        >
                          {/* ---------- HEADER ---------- */}
                          <div className="flex justify-between items-center px-4 py-3 border-b">
                            <h3 className="text-lg font-semibold">Select State</h3>
                            <button
                              className="text-red-500 text-xl"
                              onClick={() => setShowStateList(false)}
                            >
                              ×
                            </button>
                          </div>

                          {/* ---------- ADD STATE ---------- */}
                          <div className="px-4 py-3 border-b flex justify-end">
                            <button
                              className="
                                text-xs font-semibold text-emerald-700
                                border border-emerald-600 px-3 py-1.5
                                rounded-md hover:bg-emerald-600 hover:text-white
                              "
                              onClick={() => {
                                setShowStateList(false)
                                setShowStateModal(true)
                              }}
                            >
                              + Add State
                            </button>
                          </div>

                          {/* ---------- STATE LIST ---------- */}
                          <ul className="p-3 space-y-2">
                            {Object.values(states).map((state) => (
                              <li
                                key={state.id}
                                className="
                                  cursor-pointer px-3 py-2 rounded
                                  hover:bg-emerald-100
                                "
                                onClick={() => {
                                  updateField("state", state)
                                  setShowStateList(false)
                                }}
                              >
                                {state.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                    </div>

                    <div className="relative">
                      {/* ---------- LABEL ---------- */}
                      <label className="block text-sm mb-1 font-medium">Country</label>

                      {/* ---------- SELECT BOX ---------- */}
                      <div
                        className="border border-gray-300 rounded-lg px-4 py-2.5 bg-white cursor-pointer text-sm
                                  flex justify-between items-center"
                        onClick={() => setShowCountryList(true)}
                      >
                        {formData.country?.name || "Select Country"}
                        <FaPlus className="text-xs text-emerald-700" />
                      </div>

                      {/* ---------- DROPDOWN (INSIDE MODAL, NO OVERFLOW) ---------- */}
                      {showCountryList && (
                        <div
                          className="absolute top-full mt-2 right-0 sm:left-0 z-50"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div
                            className="bg-white w-64 sm:w-80 max-h-96 rounded-xl shadow-xl border overflow-y-auto"
                          >
                            {/* HEADER */}
                            <div className="flex justify-between items-center px-4 py-3 border-b">
                              <h3 className="text-sm font-semibold">Select Country</h3>
                              <button
                                className="text-red-500 text-lg"
                                onClick={() => setShowCountryList(false)}
                              >
                                ×
                              </button>
                            </div>

                            {/* ADD COUNTRY */}
                            <div className="px-4 py-2 border-b flex justify-end">
                              <button
                                className="text-xs font-semibold text-emerald-700
                                  border border-emerald-600 px-3 py-1.5
                                  rounded-md hover:bg-emerald-600 hover:text-white"
                                onClick={() => {
                                  setShowCountryList(false)
                                  setShowCountryModal(true)
                                }}
                              >
                                + Add Country
                              </button>
                            </div>

                            {/* LIST */}
                            <ul className="p-3 space-y-1">
                              {Object.values(countries).map((country) => (
                                <li
                                  key={country.id}
                                  className="cursor-pointer px-3 py-2 rounded hover:bg-emerald-100"
                                  onClick={() => {
                                    updateField("country", country)
                                    setShowCountryList(false)
                                  }}
                                >
                                  {country.name}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-1">Pincode</label>
                    <input
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm
                                 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      value={formData.pincode}
                      onChange={e =>
                        setFormData(prev => ({ ...prev, pincode: e.target.value }))
                      }
                    />
                  </div>
                </div>
              </section>

              {/* Banking Details */}
              <section>
                <h3 className="text-sm font-semibold text-gray-700 border-b pb-2 mb-4 uppercase">
                  Banking Details
                </h3>

                <div>
                  <label className="block text-sm mb-1">Provide Bank Details</label>
                  <select
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm
                              focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    value={formData.provide_bank_details}
                    onChange={(e) => updateField('provide_bank_details', e.target.value)}
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </section>

              {/* Tax Registration */}
              <section>
                <h3 className="text-sm font-semibold text-gray-700 border-b pb-2 mb-4 uppercase">
                  Tax Registration Details
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">PAN / IT No</label>

                    <input
                      className="w-full border rounded-lg px-4 py-2.5 text-sm
                                focus:outline-none focus:ring-2 focus:ring-emerald-600 uppercase"
                      placeholder="ABCDE1234F"
                      value={formData.pan_it_no}
                      onChange={(e) => {
                        let value = e.target.value
                          .toUpperCase()
                          .replace(/[^A-Z0-9]/g, '')   // allow only letters & digits

                        setFormData((prev) => ({
                          ...prev,
                          pan_it_no: value,
                        }))
                      }}
                    />

                    {formData.pan_it_no &&
                      !panRegex.test(formData.pan_it_no) && (
                        <p className="text-xs text-red-600 mt-1">
                          Invalid PAN format (ABCDE1234F)
                        </p>
                      )}
                  </div>

                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Registration Type
                    </label>

                    <div className="relative">
                      {/* Trigger */}
                      <button
                        type="button"
                        onClick={() => setOpenRegType(prev => !prev)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white text-sm
                                  flex items-center justify-between focus:outline-none
                                  focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      >
                        <span className="text-gray-800">
                          {formData.registration_type || 'Select registration type'}
                        </span>

                        <span
                          className={`text-xs transition-transform duration-200 ${
                            openRegType ? 'rotate-180' : ''
                          }`}
                        >
                          ▼
                        </span>
                      </button>

                      {/* Dropdown */}
                      {openRegType && (
                        <div
                          className="absolute z-50 w-full mt-1 bg-white border border-gray-200
                                    rounded-lg shadow-lg max-h-64 overflow-auto"
                        >
                          <ul className="text-sm text-gray-700">

                            {/* Show more / less */}
                            <li
                              onClick={() => setShowMoreRegType(prev => !prev)}
                              className="px-4 py-2 text-xs font-medium text-emerald-700 cursor-pointer
                                        hover:bg-emerald-50 border-b"
                            >
                              {showMoreRegType ? 'Show fewer options' : 'Show more options'}
                            </li>

                            {/* Primary options */}
                            {[
                              'Unknown',
                              'Regular',
                              'Composition',
                              'Unregistered / Consumer',
                              'Government Entity / TDS',
                              'Regular - SEZ',
                            ].map(option => (
                              <li
                                key={option}
                                onClick={() => {
                                  updateField('registration_type', option)
                                  setOpenRegType(false)
                                  setShowMoreRegType(false)
                                }}
                                className="px-4 py-2 cursor-pointer hover:bg-emerald-100"
                              >
                                {option}
                              </li>
                            ))}

                            {/* Extended options */}
                            {showMoreRegType &&
                              [
                                'Regular - Deemed Exporter',
                                'Regular - Exports (EOU)',
                                'E-Commerce Operator',
                                'Input Service Distributor',
                                'Embassy / UN Body',
                                'Non-Resident Taxpayer',
                              ].map(option => (
                                <li
                                  key={option}
                                  onClick={() => {
                                    updateField('registration_type', option)
                                    setOpenRegType(false)
                                  }}
                                  className="px-4 py-2 cursor-pointer hover:bg-emerald-100"
                                >
                                  {option}
                                </li>
                              ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-1">GSTIN/UIN</label>
                    <input
                      className="w-full border rounded-lg px-4 py-2.5 text-sm
                                focus:outline-none focus:ring-2 focus:ring-emerald-600 uppercase"
                      placeholder="Enter GSTIN/UIN"
                      value={formData.gstin_uin}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          gstin_uin: e.target.value,
                        }))
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      Set / Alter Additional GST Details
                    </label>

                    <select
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm
                                focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      value={formData.alter_gst_details}
                      onChange={(e) => updateField('alter_gst_details', e.target.value)}
                      onKeyDown={handleGstKeyDown}
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                </div>
              </section>

            </div>
          </div>
        </div>

        {/* ================= Footer ================= */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg border text-sm font-medium hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-lg bg-emerald-700 text-sm font-medium
                      text-white hover:bg-emerald-800 shadow-md"
          >
            Save
          </button>
        </div>
      </div>

      {showUnderList && (
        <div 
          className='fixed inset-0 z-50 flex items-center justify-end'
          onClick={() => setShowUnderList(false)}
        >
          <div
            className='bg-white w-[90%] md:w-80 max-h-[40vh] overflow-y-auto rounded-xl shadow-xl md:mr-8'
            onClick={(e) => e.stopPropagation()}
          >
            <ListOfGroup
              isOpen={showUnderList}
              onClose = {() => setShowUnderList(false)}
              onSelect={((list) => {
                const data = group_under[list.name]
                setFormData(prev => ({
                  ...prev,
                  under: list.name,
                  group_id:list.id,
                  parent_group:data?.parent || ''
                }))
                setShowUnderList(false)
              })}
            />
          </div>
        </div>
      )}

      {showCountryModal && (
        <CreateCountryModal
          isOpen={showCountryModal}
          onClose={() => setShowCountryModal(false)}
          onSave={(newCountry) => {
            setCountries(prev => ({
              ...prev,
              [newCountry.id]: newCountry
            }))

            // auto-select newly created Country
            updateField("country", newCountry)
          }}
        />
      )}

      {showStateModal && (
        <CreateStateModal
          isOpen={showStateModal}
          onClose={() => setShowStateModal(false)}
          onSave={(newState) => {
            setStates(prev => ({
              ...prev,
              [newState.id]: newState
            }))

            // auto-select newly created state
            updateField("state", newState)
          }}
        />
      )}

      {showClassification && (
        <div
          className='fixed inset-0 z-50 flex justify-center items-center bg-black/20 bg-opacity-10'
          onClick={() => setShowClassification(false)}
        >
          <div
            className='bg-white w-80 max-h-96 rounded-xl shadow-xl overflow-y-auto'
            onClick={(e) => e.stopPropagation()}
          >
            <ListofClassification
              isOpen={showClassification}
              onClose={() => setShowClassification(false)}
              onSelect={(item) => {
                setFormData(prev => ({
                  ...prev,
                  hsn_classification: item.name,
                  hsn_classification_id:item.id,
                  hsn_code:item.hsn_code ||  prev.hsn_code,
                  hsn_description: item.hsn_description || prev.hsn_description,    
                }))
                setShowClassification(false)
              }}
            />
          </div>
        </div>
      )}

      {showGSTClassification && (
        <div
          className='fixed inset-0 z-50 flex justify-center items-center bg-black/20 bg-opacity-10'
          onClick={() => setShowGSTClassification(false)}
        >
          <div
            className='bg-white w-80 max-h-96 rounded-xl shadow-xl overflow-y-auto'
            onClick={(e) => e.stopPropagation()}
          >
            <ListofClassification
              isOpen={showGSTClassification}
              onClose={() => setShowGSTClassification(false)}
              onSelect={(item) => {
                setFormData(prev => ({
                  ...prev,
                  gst_classification: item.name,
                  gst_classification_id:item.id,
                  taxability_type:item.taxability_type ||  prev.taxability_type,
                  gst_rate: item.gst_rate || prev.gst_rate,    
                }))
                setShowGSTClassification(false)
              }}
            />
          </div>
        </div>
      )}

      {showBankDetails && (
        <BankDetailsModal
          isOpen={showBankDetails}
          ledgerName={formData.name}
          onClose={() => setShowBankDetails(false)}
          onSave={() => {
            setShowCountryModal(false);
          }}
        />
      )}

      {openGSTDetails && (
        <GSTDetailsModal
          isOpen={openGSTDetails}
          onClose={() => setOpenGSTDetails(false)}
          stateName={formData.state}
          transporterId={formData.gstin_uin}
          onSave={() => {
            setOpenGSTDetails(false)
          }}
        />
      )}

      {openSlabGST && (
        <>
          {console.log('Ledger Name:', formData.name)}
          <SlabGstRate
            isOpen={openSlabGST}
            onClose={() => setOpenSlabGST(false)}
            classification={formData.name}
            onSave={handleSubmit}
          />
        </>
      )}
    </div>
  )
}
