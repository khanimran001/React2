import styles from './ContactForm.module.css'
import Button from '../Button/Button'
import { MdMessage } from "react-icons/md"
import { FaPhoneAlt } from "react-icons/fa"
import { HiMail } from "react-icons/hi"
const ContactForm = () => {
  return (
    <section className={`${styles.container}`}>
      <div className={`${styles.contact_form}`}>
        <div className={styles.top_btn}>
        <Button text="VIA SUPPORT CHAT" icon={<MdMessage fontSize="24px"/>}/>
        <Button text="VIA CALL" icon={<FaPhoneAlt fontSize="24px"/>}/>
        </div>
        <Button isOutline={true} text="VIA EMAIL FORM" icon={<HiMail fontSize="24px"/>}/>
      <form>
        <div className={styles.form_controller}>
          <label htmlFor="name">Name</label>
          <input type="text" name='name'/>
        </div>
        <div className={styles.form_controller}>
          <label htmlFor="email">E-mail</label>
          <input type="email" name='email'/>
        </div>
        <div className={styles.form_controller}>
          <label htmlFor="Text">TEXT</label>
          <textarea name='Text'/>
        </div>
        <div style={{
          display : "flex",
          justifyContent : "end"
        }}>
          <Button text="SUBMIT"/>
        </div>
      </form>
      </div>
      <div className={`${styles.contact_image}`}>
        <img src="Service 24_7-pana 1.svg"/>
      </div>
    </section>
  )
}

export default ContactForm
