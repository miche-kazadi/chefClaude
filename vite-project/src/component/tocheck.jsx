
import { useState } from "react"
export default function TestAll(){
    
    function signUp(formData){
        const email = formData.get("email")
        const password = formData.get("password")
        const employmentStatus = formData.get("employmentStatus")
        const dietaryRestrictions = formData.get("dietaryRestrictions")
        const faverColor = formData.get('faverColor')
        console.log(dietaryRestrictions)  
    }
    
    return(
        <section className="sectionOfform">
            <h1> signUp form</h1>
            <form action= {signUp} className="formActioc">
                <label className="labelOfInpunt"> 
                    Email: 
                    <input 
                        type="text" 
                        name="Email"
                        defaultValue={"wichey kaiz"}
                        placeholder="wichey kaiz"
                    />
                </label>

                <label>
                    password :
                    <input 
                        type="password" 
                        name="password"
                        defaultValue={'password'} 
                    />
                </label>
                <label>
                    Description :
                    <textarea 
                        name="Description"
                        defaultValue={'this is description'}
                    >
                    </textarea>
                </label>
                <fieldset>
                    <legend>Employement Status :</legend>
                    <label >
                        <input 
                            type="radio" 
                            name="employmentStatus"
                            value={'unemployed'}
                        />
                        Unemployed
                    </label><label >
                        <input 
                            type="radio" 
                            name="employmentStatus"
                            value={'part-time'}
                        />
                        part-time
                    </label><label >
                        <input 
                            type="radio" 
                            name="employmentStatus"
                            defaultChecked={true}
                            value={'ull-time'}
                        />
                        Unemployed
                    </label>
                </fieldset>
                <fieldset>
                    <legend>Dietary restrictions:</legend>
                    <label>
                        <input type="checkbox" name="dietaryRestrictions" value="kosher" />
                        Kosher
                    </label>
                    <label>
                        <input type="checkbox" name="dietaryRestrictions" value="vegan" />
                        Vegan
                    </label>
                    <label>
                        <input type="checkbox" name="dietaryRestrictions" defaultChecked={true} value="gluten-free" />
                        Gluten-free
                    </label>
                </fieldset>
                <label>
                   <select name="faverColor">
                        <option value={'Red'}>Red</option>
                        <option value={'Orange'}>Orange</option>
                        <option value={'Yellow'}>Yellow</option>
                        <option value={'Green'}>Green</option>
                        <option value={'pink'}> pink</option>
                        <option value={'Indigo'}>Indigo</option>
                        <option value={'Violet'}>Violet</option>
                    </select>
                </label>
                <button>Submit</button>
            </form>
        </section>
    )
}