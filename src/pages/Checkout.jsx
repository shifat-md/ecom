import Container from '../components/Container'
import BreadCrumbs from '../components/BreadCrumbs'

const Checkout = () => {
  return (
    <div className='py-20'>
      <Container>
        <BreadCrumbs />
        <h2 className='font-bold text-xl mt-12.5'>Checkout</h2>
      </Container>
    </div>
  )
}

export default Checkout
