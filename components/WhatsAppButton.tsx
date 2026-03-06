const WHATSAPP_NUMBER = '918527350322'
const WHATSAPP_TEXT = 'Hello%20Magnefiq%2C%20I%20want%20a%20digital%20marketing%20consultation'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      role="button"
      aria-label="Chat with Magnefiq on WhatsApp"
      className="fixed bottom-6 right-6 z-[9999] flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-[transform,box-shadow] duration-200 ease-out hover:scale-110 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-background md:h-[60px] md:w-[60px]"
      style={{ contain: 'layout style paint' }}
    >
      <span className="sr-only">Chat with Magnefiq on WhatsApp</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width={28}
        height={28}
        fill="white"
        className="shrink-0"
        aria-hidden
      >
        <path d="M16 .395C7.164.395 0 7.559 0 16.395c0 2.89.755 5.71 2.188 8.195L0 32l7.64-2.137A15.944 15.944 0 0 0 16 32c8.836 0 16-7.164 16-16.005C32 7.559 24.836.395 16 .395zm0 29.29c-2.64 0-5.215-.688-7.46-1.992l-.534-.317-4.533 1.268 1.21-4.42-.348-.561A13.915 13.915 0 0 1 2.08 16.4c0-7.675 6.245-13.92 13.92-13.92 7.676 0 13.92 6.245 13.92 13.92 0 7.676-6.244 13.92-13.92 13.92zm7.57-10.46c-.414-.207-2.45-1.208-2.83-1.346-.38-.138-.656-.207-.932.207-.276.414-1.07 1.346-1.312 1.622-.241.276-.483.31-.897.103-.414-.207-1.748-.644-3.33-2.055-1.23-1.096-2.06-2.45-2.3-2.864-.242-.414-.026-.637.18-.843.185-.184.414-.483.62-.724.207-.242.276-.414.414-.69.138-.276.069-.517-.034-.724-.103-.207-.932-2.245-1.276-3.073-.335-.804-.676-.695-.932-.708l-.793-.014c-.276 0-.724.103-1.103.517s-1.45 1.416-1.45 3.45c0 2.034 1.485 4 1.692 4.276.207.276 2.92 4.458 7.08 6.25.99.428 1.762.683 2.365.874.994.316 1.9.272 2.616.165.798-.119 2.45-1 2.795-1.967.345-.966.345-1.795.242-1.967-.103-.173-.38-.276-.793-.483z" />
      </svg>
    </a>
  )
}
