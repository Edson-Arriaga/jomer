import AnimatedHeading from "@/components/animations/AnimatedHeading";

export default function page() {
  return (
    <main>
      <div className="flex justify-center my-10 ">
        <AnimatedHeading>Contact us</AnimatedHeading>
      </div>
      <form 
          className="mx-2 sm:mx-auto max-w-screen-sm shadow-lg grid grid-cols-2 gap-5 p-5 lg:p-10 mb-12 rounded-xl bg-white border-y-[1.5rem] border-black"
          action="https://formsubmit.co/db8e06899d780c750f034f6f69c58e8f"
          method="POST"
      >
          <h2 className="col-span-full flex items-center text-xl">Enter your details:</h2>
          <div className="col-span-full sm:col-span-1">
            <input 
                type="text"
                className="shadow-inner w-full p-2 rounded-md bg-gray-100 border-l-4 border-black"
                placeholder="Name"
                name="name"
                required
            />
          </div>
          <div className="col-span-full sm:col-span-1">
            <input 
                type="text" 
                className="shadow-inner w-full p-2 rounded-md bg-gray-100 border-l-4 border-black"
                placeholder="Last Name"
                name="lastName"
                required
            />
          </div>
          <div className="col-span-full">
          <input 
              type="email"
              className="shadow-inner w-full p-2 rounded-md bg-gray-100 border-l-4 border-black"
              placeholder="Email"
              name="email"
              required
          />
          </div>
          <div className="col-span-full">
          <input 
              type="text"
              className="shadow-inner w-full p-2 rounded-md bg-gray-100 border-l-4 border-black"
              placeholder="Subject"
              name="subject"
              required
          />
          </div>
          <div className="col-span-full row-span-2">
          <textarea
              className="shadow-inner w-full p-2 rounded-md bg-gray-100 no-resize border-l-4 border-black"
              placeholder="Message"
              name="message"
              rows={3}
              required
          ></textarea>
          </div>
          <div className="col-span-full flex justify-center">
          <button 
              type="submit"
              className="shadow hover:shadow-inner hover:bg-gray-800 ease transition-colors py-2 px-6 rounded-xl bg-black text-balck uppercase text-white"
          >
              Send
          </button>
          </div>
          <input type="hidden" name="_template" value="table"></input>
          <input type="hidden" name="_next" value="https://jomer.netlify.app/thanks/contactForm"></input>
      </form>
    </main>
  )
}
