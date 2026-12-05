import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import SocialProofLogoTray from "@/components/sections/social-proof/SocialProofLogoTray";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="10. СУ „Тодор Траянов“"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="10. СУ „Тодор Траянов“"
          title="АНКЕТА ЗА ОНЛАЙН ОБУЧЕНИЕ"
          description="Твоето мнение е важно! Сподели какво мислиш относно евентуалното преминаване към онлайн обучение."
          primaryButton={{
            text: "Попълни анкетата",
            href: "#gallery-tilt-cards"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/stack-books-houseplant-pot-blurred-background_169016-25842.jpg"
          imageAlt="empty classroom with wooden desks"
          introDelay={1.2}
          kpis={[
            {
              label: "Обхванати класове",
              value: "5–12",
              delta: "класове",
              trend: [
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12
              ]
            },
            {
              label: "Защитени данни",
              value: "100%",
              delta: "100% ок"
            },
            {
              label: "Време за попълване",
              value: "2 мин",
              trend: [
                1,
                2,
                2,
                2,
                2
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Анкетата събира мненията на учениците от 5. до 12. клас за онлайн обучението, като данните са достъпни единствено за училищния администратор."
          items={[
            {
              icon: "shield-check",
              title: "Защитени данни",
              description: "Всички отговори се преглеждат конфиденциално от ръководството на училището."
            },
            {
              icon: "graduation-cap",
              title: "За класовете 5-12",
              description: "Право на участие имат всички ученици от пети до дванадесети клас."
            },
            {
              icon: "check-circle",
              title: "Лесно и бързо",
              description: "Попълването отнема една минута и не изисква регистрация на профил."
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="Структура"
          title="Въпроси в училищната анкета"
          description="Запознай се с въпросите в анкетата и подготви своите отговори за изпращане."
          linkLabel="Към формуляра"
          ariaLabel="Преглед на въпросите в анкетата"
          items={[
            {
              title: "Две имена на ученика",
              tag: "Въпрос 1",
              date: "Задължително",
              description: "Въведи двете си имена за идентификация на отговора в училищната система.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/notebooks-with-school-supplies-wooden_23-2147654474.jpg",
              imageAlt: "Notebooks with school supplies on wooden"
            },
            {
              title: "Избор на клас",
              tag: "Въпрос 2",
              date: "Задължително",
              description: "Посочи в кой клас учиш от падащото меню с опции от 5. до 12. клас.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/organizer-snack-with-notepad-table_23-2147654442.jpg",
              imageAlt: "Organizer and snack with notepad on table"
            },
            {
              title: "Посочване на пол",
              tag: "Въпрос 3",
              date: "Задължително",
              description: "Избери между момче, момиче или опция да не посочваш пол.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/winter-sunrise-relaxation-light-beautiful-sitting_1418-17.jpg",
              imageAlt: "winter sunrise relaxation light beautiful sitting"
            },
            {
              title: "Оценка на онлайн обучението",
              tag: "Въпрос 4",
              date: "Задължително",
              description: "Отбележи дали подкрепяш преминаването към дистанционни учебни часове.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/college-students-different-ethnicities-cramming_23-2149891355.jpg",
              imageAlt: "College students of different ethnicities cramming"
            },
            {
              title: "Допълнителни коментари",
              tag: "Въпрос 5",
              date: "По избор",
              description: "Сподели своите въпроси, препоръки и мнения в текстовото поле.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/colorful-overloaded-bullet-journal_23-2150248148.jpg",
              imageAlt: "Colorful and overloaded bullet journal"
            },
            {
              title: "Изпращане на формуляра",
              tag: "Стъпка 6",
              date: "Завършване",
              description: "Натисни бутона за еднократно изпращане и потвърждение на твоя отговор.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-showing-empty-screen-tablet-new-year-s-eve-party_23-2148724162.jpg",
              imageAlt: "Woman showing an empty screen tablet on new year's eve party"
            }
          ]}
        />
      </div>

      <div id="metrics-tray-counters" data-webild-section="MetricsTrayCounters" data-webild-section-id="MetricsTrayCounters-1" data-section="metrics-tray-counters">
        <MetricsTrayCounters
          tag={{
            text: "Статистика",
            icon: "BarChart2"
          }}
          title="Активност на учениците"
          description="Обобщени ключови показатели за провежданата анкета сред учениците от училището."
          items={[
            {
              value: "5-12",
              label: "Обхванати класове в училището"
            },
            {
              value: "100%",
              label: "Защитени и анонимни данни"
            },
            {
              value: "1",
              label: "Клик за бързо изпращане"
            }
          ]}
          ariaLabel="Статистика за анкетата"
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Често задавани"
          title="Преди да"
          highlight="попълниш"
          items={[
            {
              title: "Трябва ли да създавам профил?",
              description: "Не, анкетата се попълва директно без регистрация и без необходимост от вход."
            },
            {
              title: "Кой има достъп до данните ми?",
              description: "Данните се съхраняват защитени в базата данни и са достъпни единствено за администратора."
            },
            {
              title: "Мога ли да изпратя отговора си повторно?",
              description: "Формулярът разполага със защита срещу повторно изпращане при случайно повторно натискане."
            },
            {
              title: "Задължителни ли са всички въпроси?",
              description: "Имената, класът, полът и позицията са задължителни. Полето за допълнителни предложения е по избор."
            },
            {
              title: "Докога е отворена анкетата?",
              description: "Допитването е активно за всички ученици от 5. до 12. клас на 10. СУ „Тодор Траянов“."
            }
          ]}
          help={{
            label: "Съпорт",
            title: "Имаш ли допълнителни въпроси?",
            description: "Елена Петрова от училищния екип е на разположение за съдействие.",
            cta: {
              text: "Пиши ни",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/cheerful-brunette-with-textbook-looking-camera_23-2147844633.jpg",
            imageAlt: "Cheerful brunette with textbook looking at camera"
          }}
        />
      </div>

      <div id="social-proof-logo-tray-1" data-webild-section="SocialProofLogoTray" data-webild-section-id="SocialProofLogoTray-1" data-section="social-proof-logo-tray-1">
        <SocialProofLogoTray
          className="bg-transparent"
          description="Анкетата е за всички ученици от 5. до 12. клас в училището."
          cta={{
            text: "Към анкетата",
            href: "#gallery-tilt-cards"
          }}
          items={[
            {
              name: "5. клас"
            },
            {
              name: "6. клас"
            },
            {
              name: "7. клас"
            },
            {
              name: "8. клас"
            },
            {
              name: "9. клас"
            },
            {
              name: "10. клас"
            },
            {
              name: "11. клас"
            },
            {
              name: "12. клас"
            }
          ]}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Имаш въпроси или технически проблем?"
          formTitle="Свържи се с екипа"
          fields={{
            name: "Две имена",
            email: "Имейл за връзка",
            company: "Клас",
            message: "Твоят въпрос или проблем"
          }}
          placeholders={{
            name: "Георги Петров",
            email: "admin@10su.bg",
            company: "Например 10. А клас",
            message: "Въведи твоето съобщение тук..."
          }}
          submitText="Изпрати съобщение"
          successText="Благодарим ти! Съобщението беше изпратено успешно."
          sendingText="Изпращане..."
          errorText="Възникна грешка. Моля, опитай отново."
          imageSrc="https://img.b2bpic.net/free-photo/laptop-wooden-table_53876-16546.jpg"
          imageAlt="Laptop on a wooden table"
        />
      </div>
    </>
  );
}
