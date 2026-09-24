import RefundStats from './RefundStats'
import RefundRequests from './RefundRequests'
import BackButton from '../../../../components/admin/common/BackButton';

const Refund = () => {
  return (
    <div>


      <RefundStats />
      <RefundRequests />

      <BackButton />


    </div>
  )
}

export default Refund