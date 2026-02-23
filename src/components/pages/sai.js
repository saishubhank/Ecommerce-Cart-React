function App() {
  return (
    <>
    <PaginationProvider>
      <NavBar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Navigate to='/' />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/product/:id' element={<ProductDetails />} />
           
        <Route path='*' element={<PageNotFound />} />
      </Routes>
      </PaginationProvider>
    </>
  )
}

export default App
