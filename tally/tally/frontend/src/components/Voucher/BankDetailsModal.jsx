import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import config from '../../../utils/config'
import { toast } from 'react-toastify'
import CreateBankModal from './CreateBankModal'

const MAIN_TYPES = ['End of list', 'ATM', 'Card', 'Cheque']

const EXTRA_TYPES = [
  'ECS',
  'e-fund Transfer',
  'Electronic DD/PO',
  'Electronic Cheque',
  'UPI',
  'Others',
]

export default function BankDetailsModal({ isOpen, onClose, ledgerName, onSave }) {
  if (!isOpen) return null

  const tranRef = useRef(null)
  const bankRef = useRef(null)

  const [showTranBox, setShowTranBox] = useState(false)
  const [showBankBox, setShowBankBox] = useState(false)
  const [showBankModal, setShowBankModal] = useState(false)
  const [showMore, setShowMore] = useState(false)

  const [boxPosition, setBoxPosition] = useState({ top: 0, left: 0 })
  const [bankBoxPosition, setBankBoxPosition] = useState({ top: 0, left: 0 })

  const [bank, setBank] = useState([])
  const [errors, setErrors] = useState({})
  const [upiError, setUpiError] = useState('')

  const [formData, setFormData] = useState({
    tran_type: '',
    cross_using: 'A/C Payee',
    tran_acc_number: '',
    tran_ifsc_code: '',
    tran_bank_name: '',
    upi: '',
  })

  const isCheque = formData.tran_type === 'Cheque'
  const isEfundTransfer = formData.tran_type === 'e-fund Transfer'
  const isUPI = formData.tran_type === 'UPI'

  const upiRegex = /^[6-9]\d{9}@[a-zA-Z]+$/;

  const Portal = ({ children }) => createPortal(children, document.body)

  /* ---------------- TRANSACTION DROPDOWN ---------------- */
  const openTransactionBox = (e) => {
    e.stopPropagation()
    const rect = tranRef.current.getBoundingClientRect()

    setBoxPosition({
      top: rect.bottom + window.scrollY + 8,
      left: rect.left + window.scrollX,
    })

    setShowTranBox(true)
    setShowBankBox(false)
  }

  /* ---------------- BANK DROPDOWN ---------------- */
  const openBankBox = (e) => {
    e.stopPropagation()
    const rect = bankRef.current.getBoundingClientRect()

    setBankBoxPosition({
      top: rect.bottom + window.scrollY + 8,
      left: rect.left + window.scrollX,
    })

    setShowBankBox(true)
    setShowTranBox(false)
  }

  /* ---------------- SELECT TYPE ---------------- */
  const selectType = (type) => {
    setFormData((p) => ({
      ...p,
      tran_type: type,
      tran_acc_number: '',
      tran_ifsc_code: '',
      tran_bank_name: '',
    }))
    setShowTranBox(false)
    setShowMore(false)
  }

  /* ---------------- SELECT BANK ---------------- */
  const selectBank = (name) => {
    setFormData((p) => ({ 
      ...p, 
      tran_bank_name: name.id,
    }))
    setShowBankBox(false)
  }

  /* ---------------- FETCH BANK ---------------- */
  const fetchBank = async () => {
    try {
      const res = await axios.get(`${config.baseurl}get_bank/`)
      const banks = res.data?.data || []
      setBank(banks)
      return banks
    } catch {
      toast.error('Failed to fetch banks')
      return []
    }
  }

  useEffect(() => {
    fetchBank()
  }, [])

  const handleSubmit = async () => {
    const tran_type = formData.tran_type

    if (!tran_type) {
      toast.error('Transation type is required')
      return
    }

    // ---------- CHEQUE ----------
    if (isCheque) {
      if (!formData.cross_using) {
        toast.error('Cross Using is required')
        return
      }
    }

    // ---------- E-FUND ----------
    if (isEfundTransfer) {
      if (!formData.tran_acc_number) {
        toast.error('Bank account number is required is required')
        return
      }
      if (!formData.tran_ifsc_code) {
        toast.error('Bank IFSC Code is required')
        return
      }
      if (!formData.tran_bank_name) {
        toast.error('Bank Name is required')
        return
      }
    }

    // ---------- UPI ----------
    if (isUPI) {
      if (!formData.upi) {
        setUpiError('UPI Id is required')
        return
      } 
      if (!upiRegex.test(formData.upi)) {
        setUpiError('Invalid UPI Format (eg: 9876543210@ybl)')
        return
      }
      if (!formData.tran_ifsc_code) {
        toast.error('Bank IFSC Code is required')
        return
      }
      if (!formData.tran_bank_name) {
        toast.error('Bank Name is required')
        return
      }

      setUpiError('')
    }

    /* ---------- Payload ---------- */
    const payload = {
      tran_type: formData.tran_type,
      cross_using: isCheque ? formData.cross_using : null,
      upi: isUPI ? formData.upi : null,
      tran_acc_number: isEfundTransfer || isUPI ? formData.tran_acc_number : null,
      tran_ifsc_code: isEfundTransfer || isUPI ? formData.tran_ifsc_code : null,
      tran_bank_name: isEfundTransfer || isUPI ? formData.tran_bank_name : null,
    }

    try {
      const res = await axios.post(`${config.baseurl}create_transaction/`, payload)

      toast.success('Transaction created sucessfully')
      onSave && onSave(res.data)
      onClose()
    } catch (error) {
      console.error('Failed to save the transition:', error)
      toast.error('Failed to save the transition')
    }
  }

  const selectedBankName =  bank.find((b) => b.id === formData.tran_bank_name)?.name || 'Not Applicable'

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />

      {/* MAIN MODAL */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-white w-[650px] max-w-[95vw] rounded-2xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 bg-emerald-600 text-white rounded-t-2xl">
            <h3 className="text-lg font-semibold">
              Bank Details for {ledgerName}
            </h3>
            <button onClick={onClose}>×</button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-4">
            {/* Transaction Type */}
            <div>
              <label className="text-sm font-medium mb-1 block">
                Transaction Type
              </label>
              <div
                ref={tranRef}
                onClick={openTransactionBox}
                className="border rounded-lg px-4 py-2.5 cursor-pointer flex justify-between"
              >
                <span>{formData.tran_type || 'Select Transaction Type'}</span>
                <span>▼</span>
              </div>
            </div>

            {/* Cross Using */}
            {isCheque && (
              <div>
                <label htmlFor="text-sm font-medium mb-1 block">Cross Using</label>
                <input
                  className="w-full border rounded-lg px-4 py-2.5"
                  value={formData.cross_using}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      cross_using: e.target.value,
                    }))
                  }
                />
              </div>
            )}

            {/* E-FUND */}
            {isEfundTransfer && (
              <>
                <div>
                  <label className="text-sm font-medium mb-1 block">
                    Account Number
                  </label>
                  <input
                    className="w-full border rounded-lg px-4 py-2.5"
                    placeholder="Account Number"
                    value={formData.tran_acc_number}
                    onChange={(e) =>
                      setFormData((p) => ({
                        ...p,
                        tran_acc_number: e.target.value.replace(/\D/g, ''),
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">
                    IFSC Code
                  </label>
                  <input
                    className="w-full border rounded-lg px-4 py-2.5 uppercase"
                    placeholder="IFSC Code"
                    value={formData.tran_ifsc_code}
                    onChange={(e) =>
                      setFormData((p) => ({
                        ...p,
                        tran_ifsc_code: e.target.value,
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">
                    Bank Name
                  </label>
                  <div
                    ref={bankRef}
                    onClick={openBankBox}
                    className="border rounded-lg px-4 py-2.5 cursor-pointer flex justify-between"
                  >
                    <span>
                      {selectedBankName}
                    </span>
                    <span>▼</span>
                  </div>
                </div>
              </>
            )}

            {/* UPI */}
            {isUPI && (
              <>
              <div>
                  <label className="text-sm font-medium mb-1 block">
                    UPI
                  </label>
                  <input
                    className={`w-full border rounded-lg px-4 py-2.5 ${
                      upiError ? 'border-red-500' : ''
                    }`}
                    placeholder="UPI ID (eg: 9876543210@ybl)"
                    value={formData.upi}
                    onChange={(e) => {
                      let value = e.target.value.replace(/[^0-9a-zA-Z@]/g, '');

                      setFormData((p) => ({
                        ...p,
                        upi: value,
                      }));

                      setUpiError(''); // ✅ clear error while typing
                    }}
                  />
              </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">
                    Account Number
                  </label>
                  <input
                    className="w-full border rounded-lg px-4 py-2.5"
                    placeholder="Account Number"
                    value={formData.tran_acc_number}
                    onChange={(e) =>
                      setFormData((p) => ({
                        ...p,
                        tran_acc_number: e.target.value.replace(/\D/g, ''),
                      }))
                    }
                  />

                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">
                    IFSC Code
                  </label>
                  <input
                    className="w-full border rounded-lg px-4 py-2.5 uppercase"
                    placeholder="IFSC Code"
                    value={formData.tran_ifsc_code}
                    onChange={(e) =>
                      setFormData((p) => ({
                        ...p,
                        tran_ifsc_code: e.target.value,
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">
                    BANK Name
                  </label>
                  <div
                    ref={bankRef}
                    onClick={openBankBox}
                    className="border rounded-lg px-4 py-2.5 cursor-pointer flex justify-between"
                  >
                    <span>
                      {selectedBankName}
                    </span>
                    <span>▼</span>
                  </div>
                </div>

              </>
            )}
          </div>

          {/* Footer */}
          <div className="flex gap-4 px-6 pb-6">
            <button
              className="w-full bg-emerald-600 text-white py-2 rounded-lg"
              onClick={handleSubmit}
            >
              Save
            </button>
            <button
              className="w-full bg-gray-600 text-white py-2 rounded-lg"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      {/* TRANSACTION DROPDOWN (PORTAL) */}
      {showTranBox && (
        <Portal>
          <div
            className="absolute bg-white border rounded-xl shadow-xl z-[9999] w-64"
            style={boxPosition}
          >
            <ul>
              {MAIN_TYPES.map((t) => (
                <li
                  key={t}
                  className="px-4 py-2 hover:bg-emerald-100 cursor-pointer"
                  onClick={() => selectType(t)}
                >
                  {t}
                </li>
              ))}
              {EXTRA_TYPES.map((t) => (
                <li
                  key={t}
                  className="px-4 py-2 hover:bg-emerald-100 cursor-pointer"
                  onClick={() => selectType(t)}
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Portal>
      )}

      {/* BANK DROPDOWN */}
      {showBankBox && (
        <Portal>
          <div
            className="absolute bg-white border rounded-xl shadow-xl z-[9000] w-72"
            style={bankBoxPosition}
          >
            {/* -------- Header -------- */}
            <div className="px-4 py-2 border-b">
              <span className="text-sm font-medium text-gray-700">
                Select Bank
              </span>
            </div>

            {/* -------- Create Bank (SEPARATE DIV) -------- */}
            <div className="px-4 py-2 border-b flex justify-end">
              <button
                className="text-sm text-emerald-600 hover:underline"
                onClick={() => {
                  setShowBankBox(false)
                  setShowBankModal(true)
                }}
              >
                + Create Bank
              </button>
            </div>

            {/* -------- Bank List -------- */}
            <ul className="max-h-60 overflow-y-auto">
              <li
                className="px-4 py-2 hover:bg-emerald-100 cursor-pointer"
                onClick={() => selectBank('Not Applicable')}
              >
                Not Applicable
              </li>

              {bank.map((b) => (
                <li
                  key={b.id}
                  className="px-4 py-2 hover:bg-emerald-100 cursor-pointer"
                  onClick={() => selectBank(b)}
                >
                  {b.name}
                </li>
              ))}
            </ul>
          </div>
        </Portal>
      )}

      {/* CREATE BANK MODAL */}
      <CreateBankModal
        isOpen={showBankModal}
        onClose={() => setShowBankModal(false)}
        onSave={(newBank) => {
          // 1️⃣ add new bank to list
          setBank((prev) => [...prev, newBank])

          // 2️⃣ auto-select bank name
          setFormData((p) => ({
            ...p,
            tran_bank_name: newBank.id,
          }))

          // 3️⃣ close modal
          setShowBankModal(false)
        }}
      />
    </>
  )
}
