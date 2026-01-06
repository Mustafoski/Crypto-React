const AboutPage = () => {
  return (
    <div className='about'>
      <h1 className='text-3xl font-bold mb-4'>About Crypto Dash</h1>
      <p className='mb-2'>
        Crypto Dash is a simple and intuitive cryptocurrency dashboard that
        allows users to track and analyze various cryptocurrencies in real-time.
        Our mission is to provide users with the tools they need to make
        informed decisions in the fast-paced world of digital assets.
      </p>
      <p className='mb-2'>Features of Crypto Dash include:</p>
      <ul className='list-disc list-inside mb-4'>
        <li>Real-time price updates for a wide range of cryptocurrencies.</li>
        <li>Customizable filters to find specific coins by name or symbol.</li>
        <li>
          Sorting options to organize coins by market cap, volume, and price.
        </li>
      </ul>
      <p>
        We are committed to continuously improving Crypto Dash and adding new
        features based on user feedback. If you have any suggestions or
        questions, please feel free to reach out to us!
      </p>
    </div>
  );
};

export default AboutPage;
