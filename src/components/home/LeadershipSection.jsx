import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  UserCheck,
  Building,
  ShieldCheck,
  Stethoscope
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { LEADERSHIP_TEAM, BOARD_OF_TRUSTEES, MEDICAL_DIRECTORS } from '../../data/teamData';

export default function LeadershipSection() {
  const officers = LEADERSHIP_TEAM.filter(m => m.category === 'Officer');
  const staff = LEADERSHIP_TEAM.filter(m => m.category === 'Office Staff');

  return (
    <section id="leadership" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          title="Leadership & Trust Management"
          subtitle="Governed by the Southern Asia Division of Seventh-day Adventists and dedicated executive officers."
        />

        {/* Ownership & Trust Governance Card */}
        <div id="ownership-management" className="mb-16 bg-white text-navy-900 rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-200/90 hover:border-health-300 transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                Ownership & Trust Constitution
              </h3>
              
              <p className="text-slate-600 text-sm leading-relaxed">
                The Medical Trust is a public charitable trust bearing <strong className="text-navy-900 underline decoration-health-500 underline-offset-4">Registration No. 515 of 1999</strong>. 
                This institution is owned and operated by the General Conference of Seventh-day Adventists, Southern Asia Division through its legally constituted agency, <strong>The Medical Trust of the Seventh-day Adventists</strong>.
              </p>
              
              <p className="text-slate-600 text-sm leading-relaxed">
                Management of this institution is entrusted to a <strong>Board of Trustees / Management</strong> which carries out its responsibilities in harmony with the policies of the General Conference of Seventh-day Adventists, Southern Asia Division and the coordinating role of the Medical Trust of the Seventh-day Adventists.
              </p>
            </div>

            <div className="lg:col-span-4 bg-navy-950 text-white p-6 rounded-2xl border border-navy-900 shadow-md space-y-4 text-xs">
              <div className="text-xs font-bold text-sdaAmber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Building className="w-4 h-4" />
                <span>Statutory Summary</span>
              </div>
              <div className="space-y-2 text-slate-300">
                <p><strong>Entity:</strong> The Medical Trust of the Seventh-day Adventists</p>
                <p><strong>Legal Status:</strong> Public Charitable Trust</p>
                <p><strong>Reg. No:</strong> 515 of 1999</p>
                <p><strong>Division:</strong> Southern Asia Division of SDA</p>
                <p><strong>Operating Units:</strong> 10 Hospitals & 1 Nursing College</p>
              </div>
            </div>

          </div>
        </div>

        {/* Executive Officers */}
        <div className="mb-12">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-navy-900">Executive Officers</h3>
              <p className="text-xs text-slate-500">Principal office-bearers of the Medical Trust</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
              Meet Our Team
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {officers.map((officer) => (
              <div 
                key={officer.id}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-health-400 shadow-sm hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between p-6 group"
              >
                <div>
                  <div className="w-28 h-28 mx-auto rounded-full overflow-hidden shadow-md border-2 border-white ring-4 ring-slate-100 mb-5 bg-slate-100 flex items-center justify-center">
                    {officer.image ? (
                      <img 
                        src={officer.image} 
                        alt={officer.name} 
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <Users className="w-10 h-10 text-slate-400" />
                    )}
                  </div>

                  <div className="text-center mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-navy-50 text-navy-800">
                      {officer.role}
                    </span>
                    <h4 className="text-lg font-bold text-navy-900 mt-2">
                      {officer.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {officer.organization}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 text-center leading-relaxed">
                    {officer.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Office Administration & Accounting Staff */}
        <div>
          <div className="mb-6">
            <h3 className="text-xl font-bold text-navy-900">Office Administration & Finance</h3>
            <p className="text-xs text-slate-500">Central operational staff at the Trust headquarters</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {staff.map((person) => (
              <div 
                key={person.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 hover:bg-white hover:border-health-300 hover:shadow-sm transition-all"
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm shrink-0 bg-white border border-slate-200 flex items-center justify-center">
                  {person.image ? (
                    <img 
                      src={person.image} 
                      alt={person.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserCheck className="w-8 h-8 text-slate-400" />
                  )}
                </div>

                <div className="flex-grow text-center sm:text-left space-y-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-health-700 bg-health-50 px-2 py-0.5 rounded">
                      {person.role}
                    </span>
                    <h4 className="text-base font-bold text-navy-900 mt-1">
                      {person.name}
                    </h4>
                    {!person.image && (
                      <span className="text-[10px] text-slate-400 block italic mt-0.5">
                        Official portrait photo awaiting division archive update
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600">
                    {person.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Board of Trustees / Management */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="text-xl font-bold text-navy-900">Board of Trustees</h3>
              <p className="text-xs text-slate-500">Governing trustees appointed under the Southern Asia Division of Seventh-day Adventists</p>
            </div>
            <span className="text-[11px] font-medium text-slate-500">
              List of Trustees will be updated once finalized
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BOARD_OF_TRUSTEES.map((trustee) => (
              <div
                key={trustee.id}
                className="rounded-2xl bg-slate-50 border border-slate-200/90 hover:bg-white hover:border-health-400 hover:shadow-md transition-all duration-200 p-5 flex flex-col items-center text-center justify-between"
              >
                <div className="w-full flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-slate-200 shadow-sm mb-3 flex items-center justify-center shrink-0">
                    {trustee.image ? (
                      <img
                        src={trustee.image}
                        alt={trustee.name || trustee.role}
                        className="w-full h-full object-cover object-top rounded-full"
                      />
                    ) : (
                      <ShieldCheck className="w-7 h-7 text-navy-700" />
                    )}
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-navy-50 text-navy-800 border border-navy-100 mb-2">
                    {trustee.role}
                  </span>

                  <h4 className="text-sm font-bold text-navy-900 leading-snug">
                    {trustee.name || 'Trustee Name Pending'}
                  </h4>
                </div>

                <div className="w-full pt-3 mt-3 border-t border-slate-200/80 space-y-0.5">
                  <p className="text-xs font-semibold text-navy-800 leading-snug">
                    {trustee.constituency}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {trustee.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Medical Directors & Hospital Leadership (10 Hospitals — 5 cards per row on desktop, 2 rows) */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="text-xl font-bold text-navy-900">Medical Directors & Hospital Leadership</h3>
              <p className="text-xs text-slate-500">Clinical and administrative leadership across our 10 Medical Trust Hospitals</p>
            </div>
            <span className="text-[11px] font-medium text-slate-500">
              Official Trust Directory • March 2026
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {MEDICAL_DIRECTORS.map((director) => (
              <Link
                key={director.id}
                to={`/hospitals/${director.hospitalId}`}
                className="group rounded-2xl bg-slate-50 border border-slate-200/90 hover:bg-white hover:border-health-400 hover:shadow-md transition-all duration-200 p-4 flex flex-col items-center text-center justify-between"
              >
                <div className="w-full flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-white border-2 border-slate-200 shadow-sm mb-3 flex items-center justify-center shrink-0">
                    {director.image ? (
                      <img
                        src={director.image}
                        alt={director.directorName || `${director.hospitalName} Medical Director`}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <Stethoscope className="w-7 h-7 text-health-600" />
                    )}
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-health-50 text-health-700 border border-health-100 mb-1.5">
                    {director.roleLabel || 'Medical Director'}
                  </span>

                  <h4 className="text-sm font-bold text-navy-900 leading-snug">
                    {director.directorName || 'To Be Announced'}
                  </h4>

                  {director.additionalLeaders && director.additionalLeaders.length > 0 && (
                    <div className="mt-2 space-y-1 w-full">
                      {director.additionalLeaders.map((leader, idx) => (
                        <div key={idx} className="text-[11px] leading-tight">
                          <span className="font-semibold text-navy-800 block">{leader.name}</span>
                          <span className="text-[10px] text-slate-500">{leader.role}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {(director.businessManager || director.nursingLead) && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200/70 w-full space-y-1 text-[10px] text-slate-600 leading-snug">
                      {director.businessManager && (
                        <p className="line-clamp-2">{director.businessManager}</p>
                      )}
                      {director.nursingLead && (
                        <p className="line-clamp-2 text-slate-500">{director.nursingLead}</p>
                      )}
                    </div>
                  )}
                </div>

                <div className="w-full pt-3 mt-3 border-t border-slate-200/80">
                  <p className="text-xs font-semibold text-navy-800 group-hover:text-health-700 transition-colors leading-snug line-clamp-2">
                    {director.hospitalName}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                    {director.city}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
