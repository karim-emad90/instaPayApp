import Toast from "daisyui/components/toast";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect, useRef, useState } from "react"
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast/headless";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import * as Yup from 'yup';


export default function LoginPage() {
  useEffect(()=>{
    let hasLogged = localStorage.getItem('hasLogged') || sessionStorage.getItem('hasLogged');
   
  },[])
    const[searchValue,setSearchValue] = useState();
    const navigate = useNavigate();
    
    const handleSubmit =(values) => {
      
        console.log(values);
        let dataVarefication = true;
        if(dataVarefication){
       Swal.fire({
         icon: "success",
         title: "Login",
         text: "You logged in successfully",
         });

         if(values.rememberMeIndex == true){
          localStorage.setItem('hasLogged', true);
         }else{
          sessionStorage.setItem('hasLogged', true);
         }
         
         navigate('/');
            
        }else{
            Swal.fire({
                icon:'error',
                title: 'Login Failed',
                text: 'Your login information not correct!'
            })
        }
    }

    const test = Yup.object().shape({
        userEmail: Yup.string().required('لازم تكتب ايميل هنا').email().matches(
      /@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/, // Regex to validate the domain part
      'اكتب Domain صح ياحماده' // Error message if the regex fails
    ),
        userPassword: Yup.string().required('لازم تكتب باسورد هنا').min(4),
        rememberMeIndex: Yup.boolean().required('You have to check the box')
    })
  return (
    
    <div className="w-full h-dvh overflow-auto flex items-center justify-center ">
        <Toaster/>
        <Formik
         validationSchema={test}
         initialValues={{
          userEmail:'',
          userPassword: '',
          rememberMeIndex: false
        } }
         onSubmit={handleSubmit}>
          <Form  className="w-[400px] p-4 rounded-2xl shadow bg-gray-800 border flex flex-col gap-3">
            <h1>Welome back, please login</h1>
            <Field name="userEmail"  className="input w-full " placeholder="Enter your email" />
            <ErrorMessage name='userEmail' className="text-red-500" component={'p'}/>
            <Field name="userPassword"  className="input w-full" placeholder="Enter your password" />
            <ErrorMessage name='userPassword' className="text-red-500" component={'p'}/>
            <label>
                <Field name="rememberMeIndex" type="checkbox" className=" checkbox-primary mr-3" />
                Remember me
              
            </label>
            <button type="submit" className="btn btn-primary w-full">Login</button>
          </Form>
        </Formik>
        
      
    </div>
  )
}
