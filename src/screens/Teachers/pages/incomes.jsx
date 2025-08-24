import React from 'react';
import TeacherHeader from '../../../components/ui/TeacherHeader';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';

function Incomes() {
  const incomes = [
    {
      id: '#INV2988',
      status: 'הושלם',
      amount: '₪500.00',
      date: '11.25',
      type: 'תורה חשבונית',
      userName: 'מתמשכת'
    },
    {
      id: '#INV2986',
      status: 'הושלם',
      amount: '₪90.00',
      date: '11.25',
      type: 'תורה חשבונית',
      userName: 'מתמשכת'
    },
    {
      id: '#INV2967',
      status: 'הושלם',
      amount: '₪500.00',
      date: '11.25',
      type: 'תורה חשבונית',
      userName: 'מתמשכת'
    },
    {
      id: '#INV2935',
      status: 'הושלם',
      amount: '₪500.00',
      date: '11.25',
      type: 'תורה חשבונית',
      userName: 'מתמשכת'
    },
    {
      id: '#INV2912',
      status: 'הושלם',
      amount: '₪500.00',
      date: '11.25',
      type: 'תורה חשבונית',
      userName: 'מתמשכת'
    },
    {
      id: '#INV2901',
      status: 'הושלם',
      amount: '₪183.33',
      date: '11.25',
      type: 'תורה חשבונית',
      userName: 'מתמשכת'
    }
  ];

  return (
     <>
     <TeacherHeader />
   
      <div className="px-16 bg-white relative z-10" dir='rtl'>
         <div className="text-right mb-5">
            <h1 className="text-[32px] font-[600] text-[#020627]">ההכנסות שלי</h1>
            <div className="text-[20px] font-[400] text-[#505050]">מצב הכנסות האחרונות שלך</div>
          </div>
        <div className="flex justify-between items-start mb-6">
          <div className="bg-[#F1D9321A] p-6 w-[428px] rounded-lg text-right">
            <div className="font-[600] text-[42px] text-[#010527]">2,204 ש"ח</div>
            <div className="text-sm text-[#1D1D1D] font-[500] text-[16px] mb-2">הכנסות החודש</div>
            <Button className="mt-1 bg-[#4659F7] hover:bg-[#3A4CD8] text-white rounded-[12px] text-sm px-6">
              גישה למערכת
            </Button>
          </div>
         
        </div>

        <Card className="shadow-sm border border-[#E1E1E1]">
          <div className="flex items-center justify-between p-4 border-b border-[#E1E1E1]">
              <div className="flex justify-end items-center mb-4">
              <span className="text-[#020627] text-[18px] font-[400]">כל החשבוניות</span>
            </div> 
          
            <div className="flex items-center gap-4">
           
              <div className="relative w-72">
                <Input
                  type="search"
                  placeholder="חפש חשבונית..."
                  className="w-full pl-14 border-none bg-[#F4F7F8] rounded-lg text-right"
                />
                <svg
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#020627]"
                  fill="none"
                  strokeWidth="2"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              <div className="relative">
                <select className="border border-[#E1E1E1] rounded-lg px-4 py-2 font-[600] text-right text-[#344054]">
                  <option value="">סטטוס</option>
                </select>
              </div>
            

              <Button className="bg-[#4659F7] hover:bg-[#3A4CD8] text-white rounded-[12px] text-sm px-12">
              הדר חדש
            </Button>

                 
            </div>
          </div>

          <div className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F9FAFB]">
                  <tr className="border-b border-[#E1E1E1]">
                    <th className="p-3 font-normal"></th>
                    <th className="text-right p-3 text-[#010527] font-[600] text-sm">ID</th>
                    <th className="text-right p-3 text-[#010527] font-[600] text-sm">שם המשתמש</th>
                    <th className="text-right p-3 text-[#010527] font-[600] text-sm">תאריך</th>
                    <th className="text-right p-3 text-[#010527] font-[600] text-sm">סטטוס</th>
                    <th className="text-right p-3 text-[#010527] font-[600] text-sm">סכום</th>
                    <th className="text-right p-3 text-[#010527] font-[600] text-sm">סוג</th>
                  </tr>
                </thead>
                <tbody>
                  {incomes.map((income, index) => (
                    <tr key={income.id} className={`border-b border-[#E1E1E1] hover:bg-[#F8F9FB] ${index === 2 ? 'bg-[#F1D9321A]' : ''}`}>
                      <td className="p-3 text-center border-l border-[#E1E1E1]">
                        <input type="checkbox" className="rounded border-[#E1E1E1] h-4 w-4" checked={index === 2} />
                      </td>
                      <td className="p-3 text-right text-[#0206277] border-l border-[#E1E1E1]">{income.id}</td>
                      <td className="p-3 text-right text-[#010527] border-l border-[#E1E1E1]">{income.userName}</td>
                      <td className="p-3 text-right text-[#010527] border-l border-[#E1E1E1]">{income.date}</td>
                      <td className="p-3 text-right border-l border-[#E1E1E1]">
                        <span className="inline-block px-3 py-1 bg-[#DCFCE7] text-[#22C55E] rounded-full text-sm">
                          {income.status}
                        </span>
                      </td>
                      <td className="p-3 text-right text-[#010527]">{income.amount}</td>
                      <td className="p-3 text-right text-[#010527]">{income.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-between items-center p-4 border-t border-[#E1E1E1]">
            
            <div className="flex items-center gap-2 text-[#020627] font-[600]">
              <span className="text-sm ">מציג 10 מתוך 100 רשומות</span>
              <select className="border border-[#E1E1E1] rounded-md px-2 py-1 text-sm">
                <option>10</option>
              </select>
            </div>

            <div className="flex gap-1">
              <Button variant="outline" size="icon" className="text-[#020627] font-[500] border-[#E1E1E1] rounded-md h-8 w-8 p-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Button>
              {[1, 2, 3, '...', 8, 9, 10].map((page, i) => (
                <Button
                  key={i}
                  variant="outline"
                  size="sm"
                  className={`text-[#020627] border-[#E1E1E1] font-[600] rounded-md h-8 w-8 p-0 ${page === 1 ? 'bg-[#0206277] text-[#020627]' : ''}`}
                >
                  {page}
                </Button>
              ))}
              <Button variant="outline" size="icon" className="text-[#020627] border-[#E1E1E1] rounded-md h-8 w-8 p-0">
                

                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Button>
            </div>
            
          </div>
        </Card>
      </div>
    
  </>

)
}

export default Incomes;