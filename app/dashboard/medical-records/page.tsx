'use client';

import { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Input from '@/components/Input';

interface PatientRecordState {
  reports: string[];
  prescriptions: string[];
  notes: string;
}

export default function MedicalRecordsPage() {
  const { patients } = useApp();
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(
    patients[0]?.id ?? null
  );
  const [recordsByPatient, setRecordsByPatient] = useState<Record<string, PatientRecordState>>(
    {}
  );
  const [newReport, setNewReport] = useState('');
  const [newPrescription, setNewPrescription] = useState('');

  const selectedPatient = patients.find((p) => p.id === selectedPatientId) ?? null;

  const getOrCreateRecord = (patientId: string): PatientRecordState => {
    if (recordsByPatient[patientId]) return recordsByPatient[patientId];

    const fallback: PatientRecordState = {
      reports: ['CBC Report', 'Blood Sugar', 'X-Ray Chest'],
      prescriptions: ['Paracetamol 500mg', 'Pantoprazole 40mg', 'Multivitamin'],
      notes: 'Previous treatment details can be recorded here for nurse reference.'
    };

    return fallback;
  };

  const currentRecord =
    selectedPatient && selectedPatientId ? getOrCreateRecord(selectedPatientId) : null;

  const updateRecord = (patientId: string, updater: (prev: PatientRecordState) => PatientRecordState) => {
    setRecordsByPatient((prev) => {
      const base = prev[patientId] ?? getOrCreateRecord(patientId);
      return {
        ...prev,
        [patientId]: updater(base)
      };
    });
  };

  const handleAddReport = () => {
    if (!selectedPatientId || !newReport.trim()) return;
    updateRecord(selectedPatientId, (prev) => ({
      ...prev,
      reports: [...prev.reports, newReport.trim()]
    }));
    setNewReport('');
  };

  const handleAddPrescription = () => {
    if (!selectedPatientId || !newPrescription.trim()) return;
    updateRecord(selectedPatientId, (prev) => ({
      ...prev,
      prescriptions: [...prev.prescriptions, newPrescription.trim()]
    }));
    setNewPrescription('');
  };

  const handleNotesChange = (value: string) => {
    if (!selectedPatientId) return;
    updateRecord(selectedPatientId, (prev) => ({
      ...prev,
      notes: value
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Medical Records</h1>
          <p className="text-gray-600 mt-1">
            View uploaded reports, prescriptions, and previous treatment notes for each patient.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <Card className="lg:col-span-1 bg-white">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Patients</h2>
          <p className="text-xs text-gray-500 mb-3">
            Select a patient to review their reports and prescriptions.
          </p>
          <div className="space-y-2 max-h-[480px] overflow-auto pr-2">
            {patients.map((patient) => {
              const isActive = patient.id === selectedPatientId;
              return (
                <button
                  key={patient.id}
                  type="button"
                  onClick={() => setSelectedPatientId(patient.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg border text-sm ${
                    isActive
                      ? 'bg-[#0297A7] border-[#0297A7] text-white'
                      : 'bg-white border-gray-200 text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <p className="font-medium">{patient.name}</p>
                  <p className="text-xs opacity-80">
                    {patient.age} yrs · {patient.city}, {patient.state}
                  </p>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Record Details */}
        <div className="lg:col-span-2 space-y-4">
          {selectedPatient && currentRecord ? (
            <>
              <Card className="bg-white">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                      {selectedPatient.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {selectedPatient.age} yrs · {selectedPatient.city}, {selectedPatient.state}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Mobile: {selectedPatient.mobile} · Emergency: {selectedPatient.emergencyContact}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Reports */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-2">Uploaded Reports</h3>
                    <ul className="space-y-1 text-sm text-gray-700 mb-3">
                      {currentRecord.reports.map((report, index) => (
                        <li
                          key={`${report}-${index}`}
                          className="px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-100"
                        >
                          {report}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-2 items-center">
                      <Input
                        placeholder="Add report name (e.g. CT Scan Abdomen)"
                        value={newReport}
                        onChange={(e) => setNewReport(e.target.value)}
                        className="flex-1"
                      />
                      <Button size="sm" onClick={handleAddReport}>
                        Add
                      </Button>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1">
                      Note: This is a demo UI. Actual files are not uploaded, only record names.
                    </p>
                  </div>

                  {/* Prescriptions */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-2">
                      Doctor&apos;s Prescriptions
                    </h3>
                    <ul className="space-y-1 text-sm text-gray-700 mb-3">
                      {currentRecord.prescriptions.map((item, index) => (
                        <li
                          key={`${item}-${index}`}
                          className="px-3 py-1.5 rounded-lg bg-green-50 border border-green-100"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-2 items-center">
                      <Input
                        placeholder="Add prescription (e.g. Inj. Ceftriaxone 1g IV BD)"
                        value={newPrescription}
                        onChange={(e) => setNewPrescription(e.target.value)}
                        className="flex-1"
                      />
                      <Button size="sm" onClick={handleAddPrescription}>
                        Add
                      </Button>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1">
                      Nurses can quickly see latest medication orders from the doctor.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-white">
                <h3 className="text-sm font-semibold text-gray-800 mb-2">
                  Previous Treatment Notes
                </h3>
                <p className="text-xs text-gray-500 mb-2">
                  Use this space to add handover notes for next shift or important observations.
                </p>
                <textarea
                  rows={5}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0297A7] focus:border-transparent"
                  placeholder="E.g. Patient admitted with fever since 3 days. On IV antibiotics, vitals stable, monitor temperature 4 hourly..."
                  value={currentRecord.notes}
                  onChange={(e) => handleNotesChange(e.target.value)}
                />
              </Card>
            </>
          ) : (
            <Card className="bg-white flex items-center justify-center h-64">
              <p className="text-gray-500 text-sm">Select a patient from the list to view records.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}


