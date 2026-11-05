import AccountCredentials from './components/AccountCredentials';
import SecurityTicket from './components/SecurityTicket';

const Setings = () => {
  return (
    <div className='bg-transparent py-4 px-2 sm:px-4 flex flex-col gap-6 w-full max-w-5xl'>
        <AccountCredentials />
        <SecurityTicket />
    </div>
  );
};

export default Setings;
