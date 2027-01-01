import { useState } from "react"
import type { PieceCategory } from "@/types"

export default function CustomizationForm() {

    const [category, setCategory] = useState<PieceCategory | ''>('')
    const [budget, setBudget] = useState(false)

    return (
        <form
            className="mx-auto sm:w-full max-w-screen-sm shadow-lg grid grid-cols-1 mt-10 gap-5 p-10 px-5 sm:px-10 pt-5 mb-20 rounded-xl sm:grid-cols-2 bg-white border border-y-[1.5rem] border-y-black"
            action="https://formsubmit.co/db8e06899d780c750f034f6f69c58e8f"
            method="POST"
            encType="multipart/form-data"
        >
            <div className="sm:col-span-2">
                <h2 className="flex items-center text-[1.15rem] font-bold">Enter the details of your desired piece:</h2>
                <p>We'll create the <span className="text-red-500 uppercase font-bold text-[0.95rem]">perfect piece for you </span>according to your needs.</p>
            </div>

            <select
                className="shadow-inner w-full rounded-md bg-gray-100 p-2 py-3 border-l-4 border-black"
                name="pieceType"
                onChange={e => setCategory(e.target.value as PieceCategory | '')}
                value={category}
                required
            >
                <option value="" disabled className='opacity-55'>-- Piece Type --</option>
                <option value="chain">Chain</option>
                <option value="cuffBracelet">Cuff Bracelet</option>
                <option value="earrings">Earrings</option>
                <option value="engagementRing">Engagement Ring</option>
                <option value="weddingBandSet">Wedding Band Set</option>
                <option value="pendant">Pendant</option>
                <option value="ring">Ring</option>
            </select>

            {category === 'ring' || category === 'engagementRing' || category === 'weddingBandSet' ? (
                    <div className="flex gap-2">
                        <select
                            className="shadow-inner w-full h-10 p-3 rounded-md bg-gray-100 border-l-4 border-black"
                            defaultValue=""
                            name="size"
                        >
                            <option value="" disabled className='opacity-55'>{category === 'weddingBandSet' ? 'Size 1' : '-- Ring Size --'}</option>
                            <option value="4">4</option>
                            <option value="4.5">4.5</option>
                            <option value="5">5</option>
                            <option value="5.5">5.5</option>
                            <option value="6">6</option>
                            <option value="6.5">6.5</option>
                            <option value="7">7</option>
                            <option value="7.5">7.5</option>
                            <option value="8">8</option>
                            <option value="8.5">8.5</option>
                            <option value="9">9</option>
                            <option value="9.5">9.5</option>
                            <option value="10">10</option>
                            <option value="10.5">10.5</option>
                            <option value="11">11</option>
                            <option value="11.5">11.5</option>
                            <option value="12">12</option>
                        </select>

                        {category === 'weddingBandSet' && (
                            <select
                                className="shadow-inner w-full p-3 h-10 rounded-md bg-gray-100 border-l-4 border-black"
                                defaultValue=""
                                name="size2"
                            >
                                <option value="" disabled className='opacity-55'>Size 2</option>
                                <option value="4">4</option>
                                <option value="4.5">4.5</option>
                                <option value="5">5</option>
                                <option value="5.5">5.5</option>
                                <option value="6">6</option>
                                <option value="6.5">6.5</option>
                                <option value="7">7</option>
                                <option value="7.5">7.5</option>
                                <option value="8">8</option>
                                <option value="8.5">8.5</option>
                                <option value="9">9</option>
                                <option value="9.5">9.5</option>
                                <option value="10">10</option>
                                <option value="10.5">10.5</option>
                                <option value="11">11</option>
                                <option value="11.5">11.5</option>
                                <option value="12">12</option>
                            </select>
                        )}
                    </div>
                ) : (
                    <>
                        {category === 'cuffBracelet' || category === 'chain' || category === 'pendant' ? (
                                <input
                                    type="number"
                                    className="shadow-inner w-full p-2 h-10 rounded-md bg-gray-100 border-l-4 border-black"
                                    placeholder="Size in cm. E.g. 23, 30, 21."
                                    name="size"
                                />
                            ) : (
                                <input
                                    type="text"
                                    className="shadow-inner w-full p-2 h-10 rounded-md bg-gray-100"
                                    placeholder={category === '' ? 'Size' : 'One Size'}
                                    name="size"
                                    disabled
                                />
                        )}
                    </>
                )} 


            <div className="containerRadio containerRadioCustomization font-black mt-5 uppercase">
                <h3 className="text-center uppercase mb-4 col-span-2 text-lg">Gold Purity</h3>
                <label className="flex justify-center sm:justify-normal">
                    <input type="radio" name="goldPurity" value="10K"/>
                    <span className="font-black before:bg-amber-100">10K</span>
                </label>
                <label className="flex justify-center sm:justify-normal">
                    <input type="radio" name="goldPurity" value="12K"/>
                    <span className="font-black before:bg-amber-200">12K</span>
                </label>
                <label className="flex justify-center sm:justify-normal">
                    <input type="radio" name="goldPurity" value="14K"/>
                    <span className="font-black before:bg-amber-300">14K</span>
                </label>
                <label className="flex justify-center sm:justify-normal">
                    <input type="radio" name="goldPurity" value="18K"/>
                    <span className="font-black before:bg-amber-400">18K</span>
                </label>
            </div>

            <div className="sm:col-span-1 containerRadio containerRadioCustomization justify-center font-black mt-5 uppercase">
                <h3 className="text-center uppercase mb-4 col-span-2 text-lg">Gold Color</h3>
                <label className="flex justify-center sm:justify-normal">
                    <input type="radio" name="goldColor" value="Yellow"/>
                    <span className="font-black before:bg-amber-200">Yellow</span>
                </label>
                <label className="flex justify-center sm:justify-normal">
                    <input type="radio" name="goldColor" value="White"/>
                    <span className="font-black">White<p className="text-transparent">....</p></span>
                </label>
                <label className="flex justify-center sm:justify-normal">
                    <input type="radio" name="goldColor" value="Rose"/>
                    <span className="font-black before:bg-rose-300">Rose<p className="text-transparent">...........</p></span>
                </label>
                <label className="flex justify-center sm:justify-normal">
                    <input type="radio" name="goldColor" value="Florentine"/>
                    <span className="font-black before:bg-florentine">Florentine</span>
                </label>
            </div>

            <input 
                type="email"
                className="shadow-inner w-full p-2 rounded-md bg-gray-100 sm:col-span-2 border-l-4 border-black"
                placeholder="Email"
                name="email"
                required
            />

            <textarea
                className="shadow-inner w-full p-2 rounded-md bg-gray-100 no-resize sm:col-span-2 border-l-4 border-black"
                placeholder="Additional details about your desired piece:"
                name="details"
                rows={3}
                required
            ></textarea>

            <div className="h-full sm:col-span-2 mt-2 flex flex-col justify-center items-center">
                <label htmlFor="image" className="text-center uppercase mb-4 font-bold">Upload an image of the piece you want us to recreate:</label>
                <input 
                    type="file" 
                    id="image"
                    name="image"
                    accept="image/png, image/jpeg"
                    className="pl-14"
                    required
                />
            </div>

            <div className="sm:col-span-2 gap-10 redio">
                <div className="containerRadio">
                    <h3 className="text-center uppercase mb-4 mt-5 font-black col-span-2">Do you have a budget in mind?</h3>
                    <label className="flex items-center col-span-2">
                        <input 
                            type="radio"
                            name="budgetOption"
                            value="yes"
                            onChange={() => setBudget(true)}
                        />
                        <span className="font-black">Yes</span>
                        <p className="text-red-600 font-black text-sm pl-2">*We'll customize the piece to fit your budget.</p>
                    </label>
                    <label className="flex items-center col-span-2">
                        <input 
                            type="radio"
                            name="budgetOption"
                            value="no"
                            onChange={() => setBudget(false)}
                        />
                        <span className="font-black">No</span>
                        <p className="text-red-600 font-black text-sm pl-2">*We'll recreate the piece as accurately as possible.</p>
                    </label>
                </div>

                <input 
                    type="number"
                    className={budget ? "shadow-inner w-full p-2 border-l-4 border-black rounded-md bg-gray-100 block mt-4" : "hidden"}
                    placeholder="Budget"
                    name="budget"
                    required={budget}
                    disabled={!budget}
                />
            </div>

            <div className="sm:col-span-2 flex justify-center">
                <button 
                    type="submit"
                    className="shadow hover:shadow-inner hover:bg-gray-800 ease transition-colors py-2 px-8 rounded-xl bg-black uppercase text-white"
                >
                Submit
                </button>
            </div>

            <input type="hidden" name="_template" value="table"></input>
            <input type="hidden" name="_next" value="https://jomer.netlify.app/thanks/customizationForm"></input>
        </form>
    )
}