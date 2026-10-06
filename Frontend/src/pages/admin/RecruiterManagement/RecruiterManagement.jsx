
import RecruiterStats from './components/RecruiterStats'
import RecruiterTable from './components/RecruiterTable'
import RecruiterHeader from './components/RecruiterHeader'

const RecruiterManagement = () => {
  return (
    <div className="w-full space-y-4 sm:space-y-6 pb-12">
      <RecruiterHeader />
      <RecruiterStats />  
      <RecruiterTable />
    </div>
  );
};

export default RecruiterManagement