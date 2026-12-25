import { Translations } from '../types';

/*
 * t() keys: `area.name`, for example `nav.dashboard`. See src/ui/I18N.md.
 * New strings carry all 8 languages, in LANGS order; TypeScript rejects a missing one.
 * The older `translations` object below covers only some languages and falls back to English.
 */
export const LANGS = ['en', 'hi', 'es', 'fr', 'ar', 'bn', 'pt', 'zh'] as const;
export type AppLanguage = typeof LANGS[number];
export type Row = readonly [en: string, hi: string, es: string, fr: string, ar: string, bn: string, pt: string, zh: string];
export const LANG_NAMES: Record<AppLanguage, string> = { en: 'English', hi: 'हिन्दी', es: 'Español', fr: 'Français', ar: 'العربية', bn: 'বাংলা', pt: 'Português', zh: '中文' };

export const messages: Record<string, Row> = {
  'common.close': ['Close', 'बंद करें', 'Cerrar', 'Fermer', 'إغلاق', 'বন্ধ করুন', 'Fechar', '关闭'],
  'common.loading': ['Loading…', 'लोड हो रहा है…', 'Cargando…', 'Chargement…', 'جارٍ التحميل…', 'লোড হচ্ছে…', 'Carregando…', '加载中…'],
  'common.session': ['Checking your session…', 'आपका सत्र जाँचा जा रहा है…', 'Comprobando tu sesión…', 'Vérification de votre session…', 'جارٍ التحقق من جلستك…', 'আপনার সেশন যাচাই হচ্ছে…', 'Verificando sua sessão…', '正在检查登录状态…'],
  'common.language': ['Language', 'भाषा', 'Idioma', 'Langue', 'اللغة', 'ভাষা', 'Idioma', '语言'],
  'common.theme': ['Switch light or dark mode', 'लाइट या डार्क मोड बदलें', 'Cambiar entre modo claro y oscuro', 'Basculer entre mode clair et sombre', 'التبديل بين الوضع الفاتح والداكن', 'লাইট বা ডার্ক মোড বদলান', 'Alternar entre modo claro e escuro', '切换浅色或深色模式'],
  'public.h1': ['Your family’s health, kept in order.', 'आपके परिवार की सेहत, व्यवस्थित।', 'La salud de tu familia, en orden.', 'La santé de votre famille, bien organisée.', 'صحة عائلتك، منظمة.', 'আপনার পরিবারের স্বাস্থ্য, গোছানো।', 'A saúde da sua família, organizada.', '家人的健康，井然有序。'],
  'public.sub': ['Medicines, daily records and emergency contacts in one account.', 'दवाइयाँ, रोज़ का रिकॉर्ड और आपातकालीन संपर्क एक खाते में।', 'Medicamentos, registros diarios y contactos de emergencia en una cuenta.', 'Médicaments, suivi quotidien et contacts d’urgence dans un seul compte.', 'الأدوية والسجلات اليومية وجهات اتصال الطوارئ في حساب واحد.', 'ওষুধ, দৈনিক রেকর্ড ও জরুরি যোগাযোগ এক অ্যাকাউন্টে।', 'Medicamentos, registros diários e contatos de emergência em uma conta.', '药物、日常记录和紧急联系人，一个账户管理。'],
  'public.create': ['Create account', 'खाता बनाएँ', 'Crear cuenta', 'Créer un compte', 'إنشاء حساب', 'অ্যাকাউন্ট খুলুন', 'Criar conta', '创建账户'],
  'public.signin': ['Sign in', 'साइन इन', 'Iniciar sesión', 'Se connecter', 'تسجيل الدخول', 'সাইন ইন', 'Entrar', '登录'],
  'public.name': ['Full name', 'पूरा नाम', 'Nombre completo', 'Nom complet', 'الاسم الكامل', 'পুরো নাম', 'Nome completo', '姓名'],
  'public.email': ['Email', 'ईमेल', 'Correo', 'E-mail', 'البريد الإلكتروني', 'ইমেইল', 'E-mail', '电子邮箱'],
  'public.password': ['Password', 'पासवर्ड', 'Contraseña', 'Mot de passe', 'كلمة المرور', 'পাসওয়ার্ড', 'Senha', '密码'],
  'public.phone': ['Phone number', 'फ़ोन नंबर', 'Teléfono', 'Téléphone', 'رقم الهاتف', 'ফোন নম্বর', 'Telefone', '手机号码'],
  'public.send': ['Send OTP', 'OTP भेजें', 'Enviar código', 'Envoyer le code', 'إرسال الرمز', 'OTP পাঠান', 'Enviar código', '发送验证码'],
  'public.code': ['6-digit code', '6 अंकों का कोड', 'Código de 6 dígitos', 'Code à 6 chiffres', 'رمز من 6 أرقام', '৬ সংখ্যার কোড', 'Código de 6 dígitos', '6位验证码'],
  'public.verify': ['Verify', 'सत्यापित करें', 'Verificar', 'Vérifier', 'تحقق', 'যাচাই করুন', 'Verificar', '验证'],
  'public.google': ['Continue with Google', 'Google से जारी रखें', 'Continuar con Google', 'Continuer avec Google', 'المتابعة باستخدام Google', 'Google দিয়ে চালিয়ে যান', 'Continuar com Google', '使用 Google 继续'],
  'public.forgot': ['Forgot password', 'पासवर्ड भूल गए', 'Olvidé mi contraseña', 'Mot de passe oublié', 'نسيت كلمة المرور', 'পাসওয়ার্ড ভুলে গেছেন', 'Esqueci a senha', '忘记密码'],
  'public.emergency': ['Emergency', 'आपातकाल', 'Emergencia', 'Urgence', 'طوارئ', 'জরুরি', 'Emergência', '紧急求助'],
  'public.medicines': ['Medicines', 'दवाइयाँ', 'Medicamentos', 'Médicaments', 'الأدوية', 'ওষুধ', 'Medicamentos', '药物'],
  'public.log': ['Daily log', 'रोज़ का रिकॉर्ड', 'Registro diario', 'Suivi quotidien', 'السجل اليومي', 'দৈনিক রেকর্ড', 'Registro diário', '每日记录'],
  'public.tools': ['Emergency tools', 'आपातकालीन टूल', 'Herramientas de emergencia', 'Outils d’urgence', 'أدوات الطوارئ', 'জরুরি টুল', 'Ferramentas de emergência', '应急工具'],
  'public.note': ['This app does not diagnose or replace a doctor.', 'यह ऐप निदान नहीं करता और डॉक्टर की जगह नहीं लेता।', 'Esta app no diagnostica ni sustituye al médico.', 'Cette application ne pose pas de diagnostic et ne remplace pas un médecin.', 'هذا التطبيق لا يشخّص ولا يغني عن الطبيب.', 'এই অ্যাপ রোগ নির্ণয় করে না, ডাক্তারের বিকল্প নয়।', 'Este app não diagnostica nem substitui o médico.', '本应用不做诊断，也不能代替医生。'],
  'landing.medicinesText': ['Keep one list of the medicines you take and how your doctor told you to take them.', 'अपनी दवाइयों और डॉक्टर के बताए तरीके की एक सूची रखें।', 'Guarda una lista de tus medicamentos y cómo te indicó tu médico tomarlos.', 'Gardez une liste de vos médicaments et des consignes de votre médecin.', 'احتفظ بقائمة واحدة لأدويتك وطريقة تناولها كما وصفها طبيبك.', 'আপনার ওষুধ ও ডাক্তারের বলা খাওয়ার নিয়ম এক তালিকায় রাখুন।', 'Mantenha uma lista dos seus remédios e de como o médico mandou tomar.', '把正在服用的药物和医嘱用法记在一张清单里。'],
  'landing.logText': ['Write down water, sleep and other daily details, and look back at them later.', 'पानी, नींद और रोज़ की बातें लिखें और बाद में देखें।', 'Anota agua, sueño y otros datos diarios, y consúltalos después.', 'Notez l’eau, le sommeil et d’autres données, puis consultez-les plus tard.', 'سجّل الماء والنوم وتفاصيل يومك، وارجع إليها لاحقًا.', 'পানি, ঘুম ও দৈনিক তথ্য লিখে রাখুন, পরে দেখুন।', 'Anote água, sono e outros dados do dia e consulte depois.', '记录饮水、睡眠等日常情况，日后可随时查看。'],
  'landing.emergencyText': ['Keep emergency contacts ready. In an emergency in India, call 112 or 108.', 'आपातकालीन संपर्क तैयार रखें। भारत में आपात स्थिति में 112 या 108 पर कॉल करें।', 'Ten a mano tus contactos de emergencia. En India, llama al 112 o al 108.', 'Gardez vos contacts d’urgence prêts. En Inde, appelez le 112 ou le 108.', 'جهّز جهات اتصال الطوارئ. في الهند اتصل بـ 112 أو 108 عند الطوارئ.', 'জরুরি যোগাযোগ প্রস্তুত রাখুন। ভারতে জরুরি অবস্থায় 112 বা 108-এ কল করুন।', 'Deixe os contatos de emergência à mão. Na Índia, ligue 112 ou 108.', '备好紧急联系人。在印度遇到紧急情况请拨打 112 或 108。'],
  'landing.crisis': ['Thinking of harming yourself? Call Tele-MANAS on 14416, or 112.', 'क्या खुद को नुकसान पहुँचाने का विचार आ रहा है? Tele-MANAS 14416 या 112 पर कॉल करें।', '¿Piensas en hacerte daño? Llama a Tele-MANAS al 14416 o al 112.', 'Vous pensez à vous faire du mal ? Appelez Tele-MANAS au 14416, ou le 112.', 'هل تفكر في إيذاء نفسك؟ اتصل بـ Tele-MANAS على 14416 أو 112.', 'নিজের ক্ষতি করার কথা ভাবছেন? Tele-MANAS 14416 বা 112-এ কল করুন।', 'Pensando em se machucar? Ligue para o Tele-MANAS no 14416, ou 112.', '有伤害自己的念头吗？请拨打 Tele-MANAS 14416 或 112。'],
  'auth.weak': ['Use at least 8 characters with a letter and a number.', 'कम से कम 8 अक्षर रखें, जिनमें एक अक्षर और एक अंक हो।', 'Usa al menos 8 caracteres, con una letra y un número.', 'Utilisez au moins 8 caractères, dont une lettre et un chiffre.', 'استخدم 8 خانات على الأقل تتضمن حرفًا ورقمًا.', 'অন্তত ৮টি অক্ষর দিন, যার মধ্যে একটি বর্ণ ও একটি সংখ্যা থাকবে।', 'Use pelo menos 8 caracteres, com uma letra e um número.', '至少 8 个字符，须包含字母和数字。'],
  'auth.wrong': ['Wrong email or password.', 'ईमेल या पासवर्ड गलत है।', 'Correo o contraseña incorrectos.', 'E-mail ou mot de passe incorrect.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.', 'ইমেইল বা পাসওয়ার্ড ভুল।', 'E-mail ou senha incorretos.', '邮箱或密码错误。'],
  'auth.exists': ['An account with this email already exists.', 'इस ईमेल से खाता पहले से मौजूद है।', 'Ya existe una cuenta con este correo.', 'Un compte existe déjà avec cet e-mail.', 'يوجد حساب بهذا البريد بالفعل.', 'এই ইমেইলে আগে থেকেই একটি অ্যাকাউন্ট আছে।', 'Já existe uma conta com este e-mail.', '该邮箱已注册账户。'],
  'auth.stronger': ['Choose a stronger password.', 'ज़्यादा मज़बूत पासवर्ड चुनें।', 'Elige una contraseña más segura.', 'Choisissez un mot de passe plus robuste.', 'اختر كلمة مرور أقوى.', 'আরও শক্তিশালী পাসওয়ার্ড দিন।', 'Escolha uma senha mais forte.', '请设置更强的密码。'],
  'auth.tooMany': ['Too many attempts. Try again later.', 'बहुत ज़्यादा कोशिशें हुईं। थोड़ी देर बाद फिर करें।', 'Demasiados intentos. Inténtalo más tarde.', 'Trop de tentatives. Réessayez plus tard.', 'محاولات كثيرة. حاول لاحقًا.', 'অনেকবার চেষ্টা হয়েছে। পরে আবার করুন।', 'Muitas tentativas. Tente mais tarde.', '尝试次数过多，请稍后再试。'],
  'auth.otpWrong': ['Wrong OTP.', 'OTP गलत है।', 'Código incorrecto.', 'Code incorrect.', 'رمز التحقق غير صحيح.', 'OTP ভুল।', 'Código incorreto.', '验证码错误。'],
  'auth.otpExpired': ['OTP expired. Request a new one.', 'OTP की समय सीमा खत्म हो गई। नया मँगाएँ।', 'El código caducó. Pide uno nuevo.', 'Code expiré. Demandez-en un nouveau.', 'انتهت صلاحية الرمز. اطلب رمزًا جديدًا.', 'OTP-এর মেয়াদ শেষ। নতুন চান।', 'O código expirou. Peça um novo.', '验证码已过期，请重新获取。'],
  'auth.cancelled': ['Sign-in was cancelled.', 'साइन इन रद्द हो गया।', 'Se canceló el inicio de sesión.', 'Connexion annulée.', 'أُلغي تسجيل الدخول.', 'সাইন ইন বাতিল হয়েছে।', 'O login foi cancelado.', '已取消登录。'],
  'auth.generic': ['Something went wrong. Please try again.', 'कुछ गड़बड़ हुई। फिर कोशिश करें।', 'Algo salió mal. Inténtalo de nuevo.', 'Une erreur est survenue. Réessayez.', 'حدث خطأ. حاول مرة أخرى.', 'কিছু ভুল হয়েছে। আবার চেষ্টা করুন।', 'Algo deu errado. Tente novamente.', '出错了，请重试。'],
  'auth.notConfigured': ['Sign-in is not available: this site has not been set up yet.', 'साइन इन उपलब्ध नहीं है: यह साइट अभी सेट अप नहीं हुई है।', 'El inicio de sesión no está disponible: el sitio aún no está configurado.', 'Connexion indisponible : ce site n’est pas encore configuré.', 'تسجيل الدخول غير متاح: لم يُهيّأ هذا الموقع بعد.', 'সাইন ইন করা যাচ্ছে না: সাইটটি এখনও সেট আপ হয়নি।', 'Login indisponível: o site ainda não foi configurado.', '无法登录：本网站尚未完成配置。'],
  'auth.verifyFirst': ['Verify your email first. Check your inbox and spam folder.', 'पहले अपना ईमेल सत्यापित करें। इनबॉक्स और स्पैम फ़ोल्डर देखें।', 'Primero verifica tu correo. Revisa la bandeja de entrada y el spam.', 'Vérifiez d’abord votre e-mail. Regardez aussi les indésirables.', 'تحقق من بريدك أولًا. راجع الوارد والبريد المزعج.', 'আগে ইমেইল যাচাই করুন। ইনবক্স ও স্প্যাম ফোল্ডার দেখুন।', 'Primeiro verifique seu e-mail. Veja a caixa de entrada e o spam.', '请先验证邮箱，并检查收件箱和垃圾邮件。'],
  'auth.created': ['Account created. Open the verification link in your email, then sign in.', 'खाता बन गया। ईमेल में सत्यापन लिंक खोलें, फिर साइन इन करें।', 'Cuenta creada. Abre el enlace de verificación del correo e inicia sesión.', 'Compte créé. Ouvrez le lien reçu par e-mail, puis connectez-vous.', 'أُنشئ الحساب. افتح رابط التحقق في بريدك ثم سجّل الدخول.', 'অ্যাকাউন্ট তৈরি হয়েছে। ইমেইলের যাচাই লিংক খুলে সাইন ইন করুন।', 'Conta criada. Abra o link de verificação no e-mail e entre.', '账户已创建。请点击邮件中的验证链接后登录。'],
  'auth.resetSent': ['If an account exists, a reset link has been sent.', 'अगर खाता मौजूद है, तो रीसेट लिंक भेज दिया गया है।', 'Si la cuenta existe, se envió un enlace para restablecer.', 'Si un compte existe, un lien de réinitialisation a été envoyé.', 'إن كان الحساب موجودًا فقد أُرسل رابط إعادة التعيين.', 'অ্যাকাউন্ট থাকলে রিসেট লিংক পাঠানো হয়েছে।', 'Se a conta existir, um link de redefinição foi enviado.', '如果该账户存在，重置链接已发送。'],
  'auth.countryCode': ['Use the country code, for example +919876543210.', 'देश का कोड लगाएँ, जैसे +919876543210।', 'Usa el código de país, por ejemplo +919876543210.', 'Indiquez l’indicatif, par exemple +919876543210.', 'أضف رمز الدولة، مثل +919876543210.', 'দেশের কোড দিন, যেমন +919876543210।', 'Use o código do país, por exemplo +919876543210.', '请加国家区号，例如 +919876543210。'],
  'auth.otpSent': ['OTP sent.', 'OTP भेज दिया गया।', 'Código enviado.', 'Code envoyé.', 'أُرسل الرمز.', 'OTP পাঠানো হয়েছে।', 'Código enviado.', '验证码已发送。'],
  'auth.otpFirst': ['Request an OTP first.', 'पहले OTP मँगाएँ।', 'Primero pide un código.', 'Demandez d’abord un code.', 'اطلب رمز التحقق أولًا.', 'আগে OTP চান।', 'Peça um código primeiro.', '请先获取验证码。'],
  'auth.emailFirst': ['Enter your email first.', 'पहले अपना ईमेल लिखें।', 'Primero escribe tu correo.', 'Saisissez d’abord votre e-mail.', 'أدخل بريدك الإلكتروني أولًا.', 'আগে ইমেইল লিখুন।', 'Digite seu e-mail primeiro.', '请先输入邮箱。'],
  'auth.useEmail': ['Use email instead', 'ईमेल से करें', 'Usar correo', 'Utiliser l’e-mail', 'استخدم البريد الإلكتروني', 'ইমেইল ব্যবহার করুন', 'Usar e-mail', '改用邮箱'],
  'auth.usePhone': ['Use phone OTP', 'फ़ोन OTP से करें', 'Usar código por teléfono', 'Utiliser un code par téléphone', 'استخدم رمز الهاتف', 'ফোন OTP ব্যবহার করুন', 'Usar código por telefone', '使用手机验证码'],
  'auth.changeNumber': ['Change number', 'नंबर बदलें', 'Cambiar número', 'Changer de numéro', 'تغيير الرقم', 'নম্বর বদলান', 'Alterar número', '更换号码'],
  'welcome.title': ['Welcome, {name}', 'स्वागत है, {name}', 'Te damos la bienvenida, {name}', 'Bienvenue, {name}', 'أهلًا بك، {name}', 'স্বাগতম, {name}', 'Boas-vindas, {name}', '欢迎，{name}'],
  'welcome.text': ['Start by adding your emergency contacts and the medicines you take.', 'शुरुआत में आपातकालीन संपर्क और अपनी दवाइयाँ जोड़ें।', 'Empieza añadiendo tus contactos de emergencia y tus medicamentos.', 'Commencez par ajouter vos contacts d’urgence et vos médicaments.', 'ابدأ بإضافة جهات اتصال الطوارئ وأدويتك.', 'শুরুতে জরুরি যোগাযোগ ও আপনার ওষুধ যোগ করুন।', 'Comece adicionando contatos de emergência e seus remédios.', '先添加紧急联系人和正在服用的药物。'],
  'welcome.go': ['Go to dashboard', 'डैशबोर्ड पर जाएँ', 'Ir al panel', 'Aller au tableau de bord', 'الذهاب إلى لوحة التحكم', 'ড্যাশবোর্ডে যান', 'Ir para o painel', '进入主页'],
  'nav.main': ['Main menu', 'मुख्य मेनू', 'Menú principal', 'Menu principal', 'القائمة الرئيسية', 'প্রধান মেনু', 'Menu principal', '主菜单'],
  'nav.menu': ['Menu', 'मेनू', 'Menú', 'Menu', 'القائمة', 'মেনু', 'Menu', '菜单'],
  'nav.dashboard': ['Dashboard', 'डैशबोर्ड', 'Panel', 'Tableau de bord', 'لوحة التحكم', 'ড্যাশবোর্ড', 'Painel', '主页'],
  'nav.medications': ['Medicines', 'दवाइयाँ', 'Medicamentos', 'Médicaments', 'الأدوية', 'ওষুধ', 'Medicamentos', '药物'],
  'nav.contacts': ['Emergency contacts', 'आपातकालीन संपर्क', 'Contactos de emergencia', 'Contacts d’urgence', 'جهات اتصال الطوارئ', 'জরুরি যোগাযোগ', 'Contatos de emergência', '紧急联系人'],
  'nav.nearby': ['Nearby hospitals', 'आस-पास के अस्पताल', 'Hospitales cercanos', 'Hôpitaux à proximité', 'المستشفيات القريبة', 'কাছের হাসপাতাল', 'Hospitais próximos', '附近医院'],
  'nav.reports': ['Reports', 'रिपोर्ट', 'Informes', 'Rapports', 'التقارير', 'রিপোর্ট', 'Relatórios', '报告'],
  'nav.water': ['Water', 'पानी', 'Agua', 'Eau', 'الماء', 'পানি', 'Água', '饮水'],
  'nav.bmi': ['BMI', 'BMI', 'IMC', 'IMC', 'مؤشر كتلة الجسم', 'BMI', 'IMC', 'BMI'],
  'nav.workout': ['Exercise', 'व्यायाम', 'Ejercicio', 'Exercice', 'التمارين', 'ব্যায়াম', 'Exercício', '运动'],
  'nav.cycle': ['Menstrual cycle', 'मासिक चक्र', 'Ciclo menstrual', 'Cycle menstruel', 'الدورة الشهرية', 'মাসিক চক্র', 'Ciclo menstrual', '经期'],
  'nav.mind': ['Mental wellbeing', 'मानसिक सेहत', 'Bienestar mental', 'Bien-être mental', 'الصحة النفسية', 'মানসিক সুস্থতা', 'Bem-estar mental', '心理健康'],
  'nav.habits': ['Habits', 'आदतें', 'Hábitos', 'Habitudes', 'العادات', 'অভ্যাস', 'Hábitos', '习惯'],
  'nav.assistant': ['AI assistant', 'AI सहायक', 'Asistente de IA', 'Assistant IA', 'مساعد الذكاء الاصطناعي', 'AI সহায়ক', 'Assistente de IA', 'AI 助手'],
  'nav.mood': ['Mood companion', 'मूड साथी', 'Compañero de ánimo', 'Compagnon d’humeur', 'رفيق المزاج', 'মুড সঙ্গী', 'Companheiro de humor', '情绪陪伴'],
  'nav.booking': ['Doctor booking', 'डॉक्टर बुकिंग', 'Cita médica', 'Rendez-vous médical', 'حجز طبيب', 'ডাক্তার বুকিং', 'Consulta médica', '预约医生'],
  'nav.achievements': ['Achievements', 'उपलब्धियाँ', 'Logros', 'Réussites', 'الإنجازات', 'অর্জন', 'Conquistas', '成就'],
  'nav.devices': ['Devices', 'डिवाइस', 'Dispositivos', 'Appareils', 'الأجهزة', 'ডিভাইস', 'Dispositivos', '设备'],
  'nav.blood': ['Blood network', 'रक्त नेटवर्क', 'Red de sangre', 'Réseau sanguin', 'شبكة الدم', 'রক্ত নেটওয়ার্ক', 'Rede de sangue', '血液网络'],
  'nav.privacy': ['Privacy', 'गोपनीयता', 'Privacidad', 'Confidentialité', 'الخصوصية', 'গোপনীয়তা', 'Privacidade', '隐私'],
  'nav.logout': ['Sign out', 'साइन आउट', 'Cerrar sesión', 'Se déconnecter', 'تسجيل الخروج', 'সাইন আউট', 'Sair', '退出登录'],
  'footer.by': ['Made by Abhijit & Krishna', 'अभिजीत और कृष्णा द्वारा निर्मित', 'Hecho por Abhijit y Krishna', 'Créé par Abhijit et Krishna', 'صنعه Abhijit وKrishna', 'তৈরি করেছেন Abhijit ও Krishna', 'Feito por Abhijit e Krishna', '由 Abhijit 和 Krishna 制作'],
};

/** Lets another feature add its own strings from its own file, without editing this one. */
export function addMessages(extra: Record<string, Row>) {
  Object.assign(messages, extra);
}

export const translations: Translations = {
  returnUserDesc: {en: 'Good to see you again.', hi: 'आपको फिर देखकर अच्छा लगा।', hinglish: 'Good to see you again.', te: 'Good to see you again.', gu: 'Good to see you again.', es: 'Good to see you again.', fr: 'Good to see you again.', de: 'Good to see you again.'},
  aiHealthInsights: {en: 'Health records', hi: 'स्वास्थ्य रिकॉर्ड', hinglish: 'Health records', te: 'Health records', gu: 'Health records', es: 'Health records', fr: 'Health records', de: 'Health records'},
  securePrivate: {en: 'Private account', hi: 'निजी खाता', hinglish: 'Private account', te: 'Private account', gu: 'Private account', es: 'Private account', fr: 'Private account', de: 'Private account'},
  trackers12: {en: 'Daily trackers', hi: 'दैनिक ट्रैकर', hinglish: 'Daily trackers', te: 'Daily trackers', gu: 'Daily trackers', es: 'Daily trackers', fr: 'Daily trackers', de: 'Daily trackers'},
  // === GLOBAL / APP-WIDE ===
  appTitle: {
    en: 'Arogya Care', hi: 'आरोग्य केयर', hinglish: 'Arogya Care',
    te: 'ఆరోగ్య కేర్', gu: 'આરોગ્ય કેર', es: 'Cuidado Arogya', fr: 'Soins Arogya', de: 'Arogya Pflege'
  },
  welcomeBack: {
    en: 'Welcome back', hi: 'वापस स्वागत है', hinglish: 'Welcome back',
    te: 'స్వాగతం', gu: 'સ્વાગત છે', es: 'Bienvenido de nuevo', fr: 'Bon retour', de: 'Willkommen zurück'
  },
  readyToContinue: {
    en: 'Ready to continue your health journey today?', hi: 'आज अपनी स्वास्थ्य यात्रा जारी रखने के लिए तैयार हैं?', hinglish: 'Aaj apni health journey continue karne ke liye ready ho?',
    te: 'ఈరోజు మీ ఆరోగ్య ప్రయాణాన్ని కొనసాగించడానికి సిద్ధంగా ఉన్నారా?', gu: 'આજે તમારી આરોગ્ય યાત્રા શરૂ કરવા તૈયાર છો?', es: '¿Listo para continuar tu viaje de salud hoy?', fr: 'Prêt à continuer votre parcours de santé aujourd\'hui ?', de: 'Bereit, Ihre Gesundheitsreise heute fortzusetzen?'
  },
  level: {
    en: 'Level', hi: 'स्तर', hinglish: 'Level',
    te: 'స్థాయి', gu: 'સ્તર', es: 'Nivel', fr: 'Niveau', de: 'Stufe'
  },
  xpPoints: {
    en: 'XP Points', hi: 'एक्सपी पॉइंट्स', hinglish: 'XP Points',
    te: 'XP పాయింట్లు', gu: 'XP પોઇન્ટ્સ', es: 'Puntos XP', fr: 'Points XP', de: 'XP-Punkte'
  },
  dayStreak: {
    en: 'Day Streak', hi: 'दिन की लकीर', hinglish: 'Days Streak',
    te: 'రోజువారీ స్ట్రీక్', gu: 'દિવસની స్ట્રીક', es: 'Racha de días', fr: 'Série de jours', de: 'Tagessträhne'
  },
  progressToLevel: {
    en: 'Progress to Level', hi: 'स्तर तक प्रगति', hinglish: 'Next level ki progress',
    te: 'తదుపరి స్థాయి ప్రగతి', gu: 'આગળના સ્તરની ప్రગતિ', es: 'Progreso al nivel', fr: 'Progression vers le niveau', de: 'Fortschritt zum Level'
  },
  completeDailyTasks: {
    en: 'Complete daily tasks to earn XP!', hi: 'एक्सपी कमाने के लिए दैनिक कार्य पूरे करें!', hinglish: 'XP earn karne ke liye daily tasks poore karo!',
    te: 'XP సంపాదించడానికి రోజువారీ పనులు పూర్తి చేయండి!', gu: 'XP મેળવવા માટે દૈનિક કાર્યો પૂર્ણ કરો!', es: '¡Completa tareas diarias para ganar XP!', fr: 'Complétez les tâches quotidiennes pour gagner des XP !', de: 'Tägliche Aufgaben abschließen, um XP zu verdienen!'
  },
  guestExplorer: {
    en: 'Guest Explorer', hi: 'अतिथि अन्वेषक', hinglish: 'Guest Explorer',
    te: 'అతిథి అన్వేషకుడు', gu: 'અતિથિ અન્વેષક', es: 'Explorador Invitado', fr: 'Explorateur Invité', de: 'Gast-Entdecker'
  },
  aarogyaMember: {
    en: 'Aarogya Member', hi: 'आरोग्य सदस्य', hinglish: 'Aarogya Member',
    te: 'ఆరోగ్య సభ్యుడు', gu: 'આરોગ્ય સભ્ય', es: 'Miembro de Aarogya', fr: 'Membre d\'Aarogya', de: 'Aarogya Mitglied'
  },
  healthIndex: {
    en: 'Health Index', hi: 'स्वास्थ्य सूचकांक', hinglish: 'Health Index',
    te: 'ఆరోగ్య సూచిక', gu: 'આરોગ્ય સૂચકાંક', es: 'Índice de Salud', fr: 'Indice de Santé', de: 'Gesundheitsindex'
  },
  status: {
    en: 'Status', hi: 'स्थिति', hinglish: 'Status',
    te: 'స్థితి', gu: 'સ્થિતિ', es: 'Estado', fr: 'Statut', de: 'Status'
  },
  active: {
    en: 'Active', hi: 'सक्रिय', hinglish: 'Active',
    te: 'క్రియాశీల', gu: 'સક્રિય', es: 'Activo', fr: 'Actif', de: 'Aktiv'
  },
  consistencyStreak: {
    en: 'Consistency Streak', hi: 'संसक्तता लकीर', hinglish: 'Consistency Streak',
    te: 'స్థిరత్వ స్ట్రీక్', gu: 'સુસંગతતા స్ట્રીક', es: 'Racha de Consistencia', fr: 'Série de Cohérence', de: 'Konsistenzsträhne'
  },
  startTrackingProgress: {
    en: 'Start tracking your daily progress', hi: 'अपनी दैनिक प्रगति को ट्रैक करना शुरू करें', hinglish: 'Daily progress track karna shuru karo',
    te: 'మీ రోజువారీ ప్రగతిని ట్రాక్ చేయడం ప్రారంభించండి', gu: 'તમારી દૈનિક પ્રગતિને ટ્રેક કરવાનું શરૂ કરો', es: 'Comienza a rastrear tu progreso diario', fr: 'Commencez à suivre vos progrès quotidiens', de: 'Beginnen Sie mit der Verfolgung Ihres täglichen Fortschritts'
  },
  activeStreakDay: {
    en: 'Active habit streak day', hi: 'सक्रिय आदत लकीर का दिन', hinglish: 'Active habit streak day',
    te: 'క్రియాశీల అలవాటు స్ట్రీక్ రోజు', gu: 'సક્રિય આદત સ્ટ્રીક દિવસ', es: 'Día de racha de hábitos activos', fr: 'Jour de série d\'habitudes actives', de: 'Aktiver Gewohnheitssträhnentag'
  },
  guestModeActive: {
    en: 'Temporary Guest Mode Active', hi: 'अस्थायी अतिथि मोड सक्रिय', hinglish: 'Temporary Guest Mode Active',
    te: 'తాత్కాలిక అతిథి మోడ్ క్రియాశీలంగా ఉంది', gu: 'કામચલાઉ અતિથિ મોડ સક્રિય', es: 'Modo de Invitado Temporal Activo', fr: 'Mode Invité Temporaire Actif', de: 'Temporärer Gästemodus aktiv'
  },
  guestModeDesc: {
    en: 'Your logs and tracker metrics are only stored locally on this browser session.', hi: 'आपके लॉग और ट्रैकर मेट्रिक्स केवल इस ब्राउज़र सत्र में स्थानीय रूप से संग्रहीत होते हैं।', hinglish: 'Aapke logs aur metrics isi browser me store ho rahe hain.',
    te: 'మీ లాగ్‌లు మరియు ట్రాకర్ కొలతలు ఈ బ్రౌజర్ సెషన్‌లో మాత్రమే స్థానికంగా నిల్వ చేయబడతాయి.', gu: 'તમારા લોગ અને ટ્રેકર મેટ્રિક્સ ફક્ત આ બ્રાઉઝર સત્ર પર સ્થાનિક રીતે સંગ્રહિત છે.', es: 'Tus registros y métricas de seguimiento solo se almacenan localmente en esta sesión del navegador.', fr: 'Vos journaux et mesures de suivi ne sont stockés que localement sur cette session de navigateur.', de: 'Ihre Protokolle und Tracker-Metriken werden nur lokal in dieser Browsersitzung gespeichert.'
  },
  createAccountPersist: {
    en: 'Create an account to persist progress', hi: 'प्रगति को बनाए रखने के लिए एक खाता बनाएं', hinglish: 'Progress save karne ke liye account banao',
    te: 'ప్రగతిని నిలిపి ఉంచడానికి ఖాతాను సృష్టించండి', gu: 'પ્રગતિ જાળવી રાખવા માટે ખાતું બનાવો', es: 'Crea una cuenta para mantener el progreso', fr: 'Créez un compte pour conserver la progression', de: 'Erstellen Sie ein Konto, um den Fortschritt zu speichern'
  },

  // === DASHBOARD FEATURES ===
  stepsToday: {
    en: 'Steps Today', hi: 'आज के कदम', hinglish: 'Aaj ke steps',
    te: 'ఈరోజు అడుగులు', gu: 'આજના ડગલાં', es: 'Pasos de hoy', fr: 'Pas aujourd\'hui', de: 'Schritte heute'
  },
  sleepHours: {
    en: 'Sleep Hours', hi: 'नींद के घंटे', hinglish: 'Sleep ke ghante',
    te: 'నిద్ర గంటలు', gu: 'ઊંઘના કલાકો', es: 'Horas de sueño', fr: 'Heures de sommeil', de: 'Schlafstunden'
  },
  medications: {
    en: 'Medications', hi: 'दवाइयां', hinglish: 'Dawaiyan',
    te: 'మందులు', gu: 'દવાઓ', es: 'Medicamentos', fr: 'Médicaments', de: 'Medikamente'
  },
  waterGoal: {
    en: 'Water Goal', hi: 'पानी का लक्ष्य', hinglish: 'Water Goal',
    te: 'నీటి లక్ష్యం', gu: 'પાણીનું ધ્યેય', es: 'Meta de agua', fr: 'Objectif d\'eau', de: 'Wasserziel'
  },
  waterIntake: {
    en: 'Water Intake', hi: 'पानी का सेवन', hinglish: 'Paani ka intake',
    te: 'నీటి వినియోగం', gu: 'પાણીનો વપરાશ', es: 'Consumo de agua', fr: 'Consommation d\'eau', de: 'Wasseraufnahme'
  },
  glasses: {
    en: 'glasses', hi: 'गिलास', hinglish: 'glasses',
    te: 'గ్లాసులు', gu: 'ગ્લાસ', es: 'vasos', fr: 'verres', de: 'Gläser'
  },
  goal: {
    en: 'Goal', hi: 'लक्ष्य', hinglish: 'Goal',
    te: 'లక్ష్యం', gu: 'ધ્યેય', es: 'Meta', fr: 'Objectif', de: 'Ziel'
  },
  completed: {
    en: 'completed', hi: 'पूर्ण', hinglish: 'completed',
    te: 'పూర్తయింది', gu: 'પૂર્ણ', es: 'completado', fr: 'terminé', de: 'abgeschlossen'
  },

  // === MOOD TRACKER ===
  moodTracker: {
    en: 'Mood Tracker', hi: 'मूड ट्रैकर', hinglish: 'Mood Tracker',
    te: 'మూడ్ ట్రాకర్', gu: 'મૂડ ટ્રેકર', es: 'Seguimiento de ánimo', fr: 'Suivi de l\'humeur', de: 'Stimmungsverfolgung'
  },
  howAreYouFeeling: {
    en: 'How are you feeling today?', hi: 'आज आप कैसा महसूस कर रहे हैं?', hinglish: 'Aaj aap kaisa feel kar rahe ho?',
    te: 'ఈరోజు మీరు ఎలా ఉన్నారు?', gu: 'આજે તમે કેવું અનુભવો છો?', es: '¿Cómo te sientes hoy?', fr: 'Comment vous sentez-vous aujourd\'hui ?', de: 'Wie fühlen Sie sich heute?'
  },
  moodHappy: { en: 'Happy', hi: 'खुश', hinglish: 'Happy', te: 'సంతోషం', gu: 'ખુશ', es: 'Feliz', fr: 'Heureux', de: 'Glücklich' },
  moodSad: { en: 'Sad', hi: 'उदास', hinglish: 'Sad', te: 'బాधా', gu: 'ઉદાસ', es: 'Triste', fr: 'Triste', de: 'Traurig' },
  moodStressed: { en: 'Stressed', hi: 'तनावग्रस्त', hinglish: 'Tension', te: 'ఆందోళన', gu: 'તણાવપૂર્ણ', es: 'Estresado', fr: 'Stressé', de: 'Gestresst' },
  moodTired: { en: 'Tired', hi: 'थका हुआ', hinglish: 'Thaka hua', te: 'అలసట', gu: 'થાકેલું', es: 'Cansado', fr: 'Fatigué', de: 'Müde' },
  moodGrateful: { en: 'Grateful', hi: 'आभारी', hinglish: 'Grateful', te: 'కృతజ్ఞత', gu: 'આભારી', es: 'Agradecido', fr: 'Reconnaissant', de: 'Dankbar' },
  moodConfident: { en: 'Confident', hi: 'आत्मविश्वासी', hinglish: 'Confident', te: 'ఆత్మవిశ్వాసం', gu: 'આત્મવિશ્વાસુ', es: 'Seguro', fr: 'Confiant', de: 'Selbstbewusst' },
  greatChoice: {
    en: 'Great choice! Tracking your mood helps build better habits', hi: 'बेहतरीन चुनाव! अपने मूड को ट्रैक करना बेहतर आदतें बनाने में मदद करता है', hinglish: 'Great choice! Mood track karne se habit building me help milti hai',
    te: 'మంచి ఎంపిక! మీ మూడ్‌ని ట్రాక్ చేయడం మంచి అలవాట్లను నిర్मించడంలో సహాయపడుతుంది', gu: 'સરસ પસંદગી! તમારા મૂડને ટ્રેક કરવાથી સારી આદતો બનાવવામાં મદદ મળે છે', es: '¡Gran elección! El seguimiento del estado de ánimo ayuda a crear mejores hábitos', fr: 'Excellent choix ! Le suivi de l\'humeur aide à développer de meilleures habitudes', de: 'Gute Wahl! Die Stimmungsverfolgung hilft, bessere Gewohnheiten aufzubauen'
  },

  // === FEATURE CARDS ===
  bmiVitalStats: {
    en: 'BMI & Vital Stats', hi: 'बीएमआई और महत्वपूर्ण आंकड़े', hinglish: 'BMI and Vital Stats',
    te: 'BMI & కీలక గణాంకాలు', gu: 'BMI અને મહત્વપૂર્ણ આંકડા', es: 'IMC y estadísticas vitales', fr: 'IMC et statistiques vitales', de: 'BMI & Vitalwerte'
  },
  bmiDescription: {
    en: 'Track your BMI, weight, blood pressure, and vital signs', hi: 'अपने बीएमआई, वजन, रक्तचाप और महत्वपूर्ण संकेतकों को ट्रैक करें', hinglish: 'Apna BMI, weight, aur blood pressure track karo',
    te: 'మీ BMI, బరువు, రక్తపోటు మరియు కీలక సంకేతాలను ట్రాక్ చేయండి', gu: 'તમારા BMI, વજન, રક્તચાપ અને મહત્વપૂર્ણ ચિહ્નોને ટ્રેક કરો', es: 'Realiza un seguimiento de tu IMC, peso, presión arterial y signos vitales', fr: 'Suivez votre IMC, votre poids, votre tension artérielle et vos signes vitaux', de: 'Verfolgen Sie Ihren BMI, Ihr Gewicht, Ihren Blutdruck und Ihre Vitalzeichen'
  },
  medicationReminder: {
    en: 'Medication Reminder', hi: 'दवा रिमाइंडर', hinglish: 'Dawai Reminder',
    te: 'మందుల రిమైండర్', gu: 'દવા રીમાઇન્ડર', es: 'Recordatorio de medicamentos', fr: 'Rappel de médicaments', de: 'Medikamentenerinnerung'
  },
  medicationDescription: {
    en: 'Never miss your medications with smart reminders', hi: 'स्मार्ट रिमाइंडर के साथ अपनी दवाएं कभी न भूलें', hinglish: 'Smart reminders se apni dawaiyan kabhi mat bhoolo',
    te: 'స్మార్ట్ రిమైండర్‌లతో మీ మందులను ఎప్పటికీ మర్చిపోకండి', gu: 'સ્માર્ટ રીમાઇન્ડર્સ સાથે તમારી દવાઓ ક્યારેય ચૂકશો નહીં', es: 'Nunca olvides tus medicamentos con recordatorios inteligentes', fr: 'Ne manquez jamais vos médicaments grâce aux rappels intelligents', de: 'Verpassen Sie nie Ihre Medikamente dank intelligenter Erinnerungen'
  },
  workoutDietPlans: {
    en: 'AI Workout & Diet Plans', hi: 'एआई वर्कआउट और आहार योजना', hinglish: 'AI Workout aur Diet Plans',
    te: 'AI వ్యాయామం & ఆహార ప్రణాళికలు', gu: 'AI વર્કઆઉટ અને આહાર યોજનાઓ', es: 'Planes de entrenamiento y dieta de IA', fr: 'Plans d\'entraînement et de régime IA', de: 'KI-Trainings- & Ernährungspläne'
  },
  workoutDescription: {
    en: 'AI-powered personalized fitness and nutrition plans', hi: 'एआई-संचालित व्यक्तिगत फिटनेस और पोषण योजनाएं', hinglish: 'AI se personalized fitness aur diet plans pao',
    te: 'AI-ఆధారిత వ్యక్తిగతీకరించిన ఫిట్‌నెస్ మరియు పోషకాహార ప్రణాళికలు', gu: 'AI-સંચાલિત વ્યક્તિગત ફિટનેસ અને પોષણ યોજનાઓ', es: 'Planes personalizados de acondicionamiento físico y nutrición basados en IA', fr: 'Plans de fitness et de nutrition personnalisés par l\'IA', de: 'KI-gestützte personalisierte Fitness- und Ernährungspläne'
  },
  mentalWellness: {
    en: 'Mental Wellness', hi: 'मानसिक स्वास्थ्य', hinglish: 'Mental Wellness',
    te: 'మానసిక ఆరోగ్యం', gu: 'માનસિક સુખાકારી', es: 'Bienestar mental', fr: 'Bien-être mental', de: 'Mentale Gesundheit'
  },
  mentalDescription: {
    en: 'Meditation, stress relief, and mental health support', hi: 'ध्यान, तनाव राहत, और मानसिक स्वास्थ्य सहायता', hinglish: 'Dhyan lagana aur tension relief',
    te: 'ధ్యానం, ఒత్తిడి ఉపశమనం మరియు మానసిక ఆరోగ్య మద్దతు', gu: 'ધ્યાન, તણાવ રાહત અને માનસિક સ્વાસ્થ્ય સપોર્ટ', es: 'Meditación, alivio del estrés y apoyo a la salud mental', fr: 'Méditation, soulagement du stress et soutien à la santé mentale', de: 'Meditation, Stressabbau und Unterstützung der mentalen Gesundheit'
  },
  menstruationTracker: {
    en: 'Menstruation Tracker', hi: 'मासिक धर्म ट्रैकर', hinglish: 'Period Tracker',
    te: 'ఋతుచక్ర ట్రాకర్', gu: 'માસિક ધર્મ ટ્રેકર', es: 'Seguimiento de menstruación', fr: 'Suivi des règles', de: 'Menstruations-Tracker'
  },
  menstruationDescription: {
    en: 'Track your menstrual cycle and get personalized insights', hi: 'अपने मासिक धर्म चक्र को ट्रैक करें और व्यक्तिगत अंतर्दृष्टि प्राप्त करें', hinglish: 'Cycle track karo aur personalized details pao',
    te: 'మీ ఋతుచక్రాన్ని ట్రాక్ చేయండి మరియు వ్యక్తిగతీకరించిన అంతర్దృష్టులను పొందండి', gu: 'તમારા માસિક ધર્મ ચક્રને ટ્રેક કરો અને વ્યક્તિગત આંતરદૃષ્ટિ મેળવો', es: 'Realiza un seguimiento de tu ciclo menstrual y obtén información personalizada', fr: 'Suivez votre cycle menstruel et obtenez des informations personnalisées', de: 'Verfolgen Sie Ihren Menstruationszyklus und erhalten Sie personalisierte Einblicke'
  },
  reportDecoder: {
    en: 'Report Decoder & Records', hi: 'रिपोर्ट डिकोडर और रिकॉर्ड', hinglish: 'Report Decode aur Records',
    te: 'రిపోర్ట డీకోడర్ & రికార్డులు', gu: 'રિપોર્ટ ડીકોડર અને રેકોર્ડ્સ', es: 'Decodificador de informes y registros', fr: 'Décodeur de rapports et dossiers', de: 'Berichtsdecoder & Aufzeichnungen'
  },
  reportDescription: {
    en: 'Upload and decode medical reports with AI assistance', hi: 'एआई सहायता के साथ मेडिकल रिपोर्ट अपलोड और डिकोड करें', hinglish: 'Medical report upload karke AI se decode karayein',
    te: 'AI సహాయంతో వైద్య నివేదికలను అప్‌లోड చేయండి మరియు డీకోడ్ చేయండి', gu: 'AI સહાયથી તબીબી અહેવાલો અપલોડ કરો અને ડીકોડ કરો', es: 'Sube y decodifica informes médicos con asistencia de IA', fr: 'Téléchargez et décodez des rapports médicaux avec l\'aide de l\'IA', de: 'Laden Sie medizinische Berichte hoch und decodieren Sie sie mit KI-Unterstützung'
  },
  nearbyServices: {
    en: 'Nearby Hospitals', hi: 'निकटतम अस्पताल', hinglish: 'Pass ke hospitals',
    te: 'దగ్గరలోని ఆసుపత్రులు', gu: 'નજીકની હોસ્પિટલો', es: 'Hospitales cercanos', fr: 'Hôpitaux à proximité', de: 'Krankenhäuser in der Nähe'
  },
  nearbyDescription: {
    en: 'Find nearby hospitals, pharmacies, and healthcare services', hi: 'निकटतम अस्पताल, फार्मेसी और स्वास्थ्य सेवाएं खोजें', hinglish: 'Aas-paas ke hospitals aur medical shops khojein',
    te: 'దగ్గరలోని ఆసుపత్రులు, ఫార్మసీలు మరియు ఆరోగ్య సేవలను కనుగొనండి', gu: 'નજીકની હોસ્પિટલો, ફાર્મસીઓ અને આરોગ્ય સેવાઓ શોધો', es: 'Encuentra hospitales, farmacias y servicios de salud cercanos', fr: 'Trouvez des hôpitaux, des pharmacies et des services de santé à proximité', de: 'Finden Sie Krankenhäuser, Apotheken und Gesundheitsdienste in der Nähe'
  },
  emergency: {
    en: 'Emergency', hi: 'आपातकाल', hinglish: 'Emergency',
    te: 'అత్యవసర పరిస్థితి', gu: 'આપાતકાલીન', es: 'Emergencia', fr: 'Urgence', de: 'Notfall'
  },
  featureComingSoon: {
    en: 'feature coming soon!', hi: 'फीचर जल्द आ रहा है!', hinglish: 'feature jaldi aayega!',
    te: 'ఈ ఫీచర్ త్వరలో వస్తుంది!', gu: 'આ સુવિધા ટૂંક સમયમાં આવી રહી છે!', es: '¡función disponible pronto!', fr: 'fonctionnalité bientôt disponible !', de: 'Funktion in Kürze verfügbar!'
  },
  aiAssistantComingSoon: {
    en: 'AI Assistant coming soon!', hi: 'एआई असिस्टेंट जल्द आ रहा है!', hinglish: 'AI Assistant jaldi aayega!',
    te: 'AI అసిస్టెంట్ త్వరలో వస్తుంది!', gu: 'AI સહાયક ટૂંક સમયમાં આવી રહ્યો છે!', es: '¡Asistente de IA disponible pronto!', fr: 'Assistant IA bientôt disponible !', de: 'KI-Assistent in Kürze verfügbar!'
  },
  emergencyContacted: {
    en: 'Emergency services contacted!', hi: 'आपातकालीन सेवाओं से संपर्क किया गया!', hinglish: 'Emergency services ko inform kar diya gaya hai!',
    te: 'అత్యవసర సేవలను సంప్రదించడం జరిగింది!', gu: 'આપાતકાલીન સેવાઓનો સંપર્ક કરવામાં આવ્યો!', es: '¡Servicios de emergencia contactados!', fr: 'Services d\'urgence contactés !', de: 'Notfalldienste kontaktiert!'
  },

  // === PAGE TITLES ===
  aiAssistant: {
    en: 'AI Health Assistant', hi: 'एआई स्वास्थ्य सहायक', hinglish: 'AI Health Assistant',
    te: 'AI ఆరోగ్య సహాయకుడు', gu: 'AI આરોગ્ય સહાયક', es: 'Asistente de salud IA', fr: 'Assistant santé IA', de: 'KI-Gesundheitsassistent'
  },
  aiMoodCompanion: {
    en: 'AI Mood Companion', hi: 'एआई मूड साथी', hinglish: 'AI Mood Companion',
    te: 'AI మూడ్ కంపానియన్', gu: 'AI మూడ్ સાથી', es: 'Compañero de ánimo IA', fr: 'Compagnon d\'humeur IA', de: 'KI-Stimmungsbegleiter'
  },
  achievements: {
    en: 'Achievements', hi: 'उपलब्धियां', hinglish: 'Achievements',
    te: 'సాధనలు', gu: 'સિદ્ધિઓ', es: 'Logros', fr: 'Réalisations', de: 'Erfolge'
  },
  emergencyContacts: {
    en: 'Emergency Contacts', hi: 'आपातकालीन संपर्क', hinglish: 'Emergency Contacts',
    te: 'అత్యవసర సంప్రదింపులు', gu: 'આપાતકાલીન સંપર્કો', es: 'Contactos de emergencia', fr: 'Contacts d\'urgence', de: 'Notfallkontakte'
  },
  habitTracker: {
    en: 'Habit Tracker', hi: 'आदत ट्रैकर', hinglish: 'Habit Tracker',
    te: 'అలవాటు ట్రాకర్', gu: 'આદત ટ્રેકર', es: 'Seguimiento de hábitos', fr: 'Suivi des habitudes', de: 'Gewohnheits-Tracker'
  },
  liveDeployment: {
    en: 'Live Deployment', hi: 'लाइव परिनियोजन', hinglish: 'Live Deployment',
    te: 'లైవ్ డిప్లాయ్‌మెంట్', gu: 'લાઇવ ડિપ્લોયમેન્ટ', es: 'Despliegue en vivo', fr: 'Déploiement en direct', de: 'Live-Bereitstellung'
  },

  // === COMMON UI ELEMENTS ===
  save: {
    en: 'Save', hi: 'सहेजें', hinglish: 'Save karo',
    te: 'సేవ్', gu: 'સાચવો', es: 'Guardar', fr: 'Enregistrer', de: 'Speichern'
  },
  cancel: {
    en: 'Cancel', hi: 'रद्द करें', hinglish: 'Cancel karo',
    te: 'ರద్దు', gu: 'રદ કરો', es: 'Cancelar', fr: 'Annuler', de: 'Abbrechen'
  },
  delete: {
    en: 'Delete', hi: 'हटाएं', hinglish: 'Delete karo',
    te: 'తొలగించు', gu: 'કાઢી નાખો', es: 'Eliminar', fr: 'Supprimer', de: 'Löschen'
  },
  add: {
    en: 'Add', hi: 'जोड़ें', hinglish: 'Add karo',
    te: 'జోడించు', gu: 'ઉમેરો', es: 'Añadir', fr: 'Ajouter', de: 'Hinzufügen'
  },
  edit: {
    en: 'Edit', hi: 'संपादित करें', hinglish: 'Edit karo',
    te: 'సవరించు', gu: 'સંપાદિત કરો', es: 'Editar', fr: 'Modifier', de: 'Bearbeiten'
  },
  submit: {
    en: 'Submit', hi: 'जमा करें', hinglish: 'Submit karo',
    te: 'సమర్పించు', gu: 'સબમિટ કરો', es: 'Enviar', fr: 'Soumettre', de: 'Einreichen'
  },
  search: {
    en: 'Search', hi: 'खोजें', hinglish: 'Search karo',
    te: 'శోధించు', gu: 'શોધો', es: 'Buscar', fr: 'Rechercher', de: 'Suchen'
  },
  back: {
    en: 'Back', hi: 'वापस', hinglish: 'Back',
    te: 'వెనుకకు', gu: 'પાછા', es: 'Atrás', fr: 'Retour', de: 'Zurück'
  },
  next: {
    en: 'Next', hi: 'अगला', hinglish: 'Next',
    te: 'తదుపరి', gu: 'આગળ', es: 'Siguiente', fr: 'Suivant', de: 'Weiter'
  },
  previous: {
    en: 'Previous', hi: 'पिछला', hinglish: 'Previous',
    te: 'మునుపటి', gu: 'અગાઉનું', es: 'Anterior', fr: 'Précédent', de: 'Zurück'
  },
  close: {
    en: 'Close', hi: 'बंद करें', hinglish: 'Band karo',
    te: 'మూసివేయి', gu: 'બંધ કરો', es: 'Cerrar', fr: 'Fermer', de: 'Schließen'
  },
  loading: {
    en: 'Loading...', hi: 'लोड हो रहा है...', hinglish: 'Loading ho raha hai...',
    te: 'లోడ్ అవుతోంది...', gu: 'લોડ થઈ રહ્યું છે...', es: 'Cargando...', fr: 'Chargement...', de: 'Laden...'
  },
  noDataAvailable: {
    en: 'No data available', hi: 'कोई डेटा उपलब्ध नहीं', hinglish: 'Koi data available nahi hai',
    te: 'డేటా అందుబాటులో లేదు', gu: 'કોઈ ડેટા ઉપલબ્ધ નથી', es: 'No hay datos disponibles', fr: 'Aucune donnée disponible', de: 'Keine Daten verfügbar'
  },

  // === WATER TRACKER PAGE ===
  todaysProgress: {
    en: 'Today\'s Progress', hi: 'आज की प्रगति', hinglish: 'Aaj ki progress',
    te: 'ఈరోజు ప్రగతి', gu: 'આજની પ્રગતિ', es: 'Progreso de hoy', fr: 'Progrès d\'aujourd\'hui', de: 'Heutiger Fortschritt'
  },
  weeklyProgress: {
    en: 'Weekly Progress', hi: 'साप्ताहिक प्रगति', hinglish: 'Weekly progress',
    te: 'వారపు ప్రగతి', gu: 'સાપ્તાહિક પ્રગતિ', es: 'Progreso semanal', fr: 'Progrès hebdomadaire', de: 'Wöchentlicher Fortschritt'
  },
  quickAdd: {
    en: 'Quick Add', hi: 'जल्दी जोड़ें', hinglish: 'Quick add',
    te: 'త్వరగా జోడించు', gu: 'ઝડપથી ઉમેરો', es: 'Añadir rápido', fr: 'Ajout rapide', de: 'Schnell hinzufügen'
  },
  consumed: {
    en: 'consumed', hi: 'सेवन किया', hinglish: 'consumed',
    te: 'వినియోగించబడింది', gu: 'સેવન કર્યું', es: 'consumido', fr: 'consommé', de: 'konsumiert'
  },

  // === MEDICATIONS PAGE ===
  addNewMedication: {
    en: 'Add New Medication', hi: 'नई दवा जोड़ें', hinglish: 'Nayi dawai add karo',
    te: 'కొత్త మందు జోడించండి', gu: 'નવી દવા ઉમેરો', es: 'Añadir nuevo medicamento', fr: 'Ajouter un nouveau médicament', de: 'Neues Medikament hinzufügen'
  },
  medicineName: {
    en: 'Medicine Name', hi: 'दवा का नाम', hinglish: 'Dawai ka naam',
    te: 'మందు పేరు', gu: 'દવાનું નામ', es: 'Nombre del medicamento', fr: 'Nom du médicament', de: 'Medikamentenname'
  },
  dosage: {
    en: 'Dosage', hi: 'खुराक', hinglish: 'Dosage',
    te: 'మోతాదు', gu: 'ડોઝ', es: 'Dosis', fr: 'Dosage', de: 'Dosierung'
  },
  frequency: {
    en: 'Frequency', hi: 'आवृत्ति', hinglish: 'Frequency',
    te: 'ఫ్రీక్వెన్సీ', gu: 'આવર્તન', es: 'Frecuencia', fr: 'Fréquence', de: 'Häufigkeit'
  },
  time: {
    en: 'Time', hi: 'समय', hinglish: 'Time',
    te: 'సమయం', gu: 'સમય', es: 'Hora', fr: 'Heure', de: 'Zeit'
  },
  taken: {
    en: 'Taken', hi: 'ली गई', hinglish: 'Le li',
    te: 'తీసుకున్నారు', gu: 'લીધી', es: 'Tomado', fr: 'Pris', de: 'Eingenommen'
  },
  pending: {
    en: 'Pending', hi: 'बाकी', hinglish: 'Pending hai',
    te: 'పెండింగ్', gu: 'બાકી', es: 'Pendiente', fr: 'En attente', de: 'Ausstehend'
  },

  // === BMI PAGE ===
  calculateBMI: {
    en: 'Calculate BMI', hi: 'बीएमआई कैलकुलेट करें', hinglish: 'BMI calculate karo',
    te: 'BMI లెక్కించండి', gu: 'BMI ગણતરી કરો', es: 'Calcular IMC', fr: 'Calculer l\'IMC', de: 'BMI berechnen'
  },
  weight: {
    en: 'Weight', hi: 'वजन', hinglish: 'Weight',
    te: 'బరువు', gu: 'વજન', es: 'Peso', fr: 'Poids', de: 'Gewicht'
  },
  height: {
    en: 'Height', hi: 'ऊंचाई', hinglish: 'Height',
    te: 'ఎత్తు', gu: 'ઊંચાઈ', es: 'Altura', fr: 'Taille', de: 'Größe'
  },
  age: {
    en: 'Age', hi: 'उम्र', hinglish: 'Age',
    te: 'వయస్సు', gu: 'ઉંમર', es: 'Edad', fr: 'Âge', de: 'Alter'
  },
  gender: {
    en: 'Gender', hi: 'लिंग', hinglish: 'Gender',
    te: 'లింగం', gu: 'લિંગ', es: 'Género', fr: 'Genre', de: 'Geschlecht'
  },
  male: {
    en: 'Male', hi: 'पुरुष', hinglish: 'Male',
    te: 'పురుషుడు', gu: 'પુરુષ', es: 'Masculino', fr: 'Homme', de: 'Männlich'
  },
  female: {
    en: 'Female', hi: 'महिला', hinglish: 'Female',
    te: 'మహిళ', gu: 'સ્ત્રી', es: 'Femenino', fr: 'Femme', de: 'Weiblich'
  },
  underweight: {
    en: 'Underweight', hi: 'कम वजन', hinglish: 'Underweight',
    te: 'తక్కువ బరువు', gu: 'ઓછું વજન', es: 'Bajo peso', fr: 'Insuffisance pondérale', de: 'Untergewicht'
  },
  normal: {
    en: 'Normal', hi: 'सामान्य', hinglish: 'Normal',
    te: 'సాధారణ', gu: 'સામાન્ય', es: 'Normal', fr: 'Normal', de: 'Normal'
  },
  overweight: {
    en: 'Overweight', hi: 'अधिक वजन', hinglish: 'Overweight',
    te: 'અધિક బరువు', gu: 'વધુ વજન', es: 'Sobrepeso', fr: 'Surpoids', de: 'Übergewicht'
  },
  obese: {
    en: 'Obese', hi: 'मोटापा', hinglish: 'Obese',
    te: 'ఊబకాయం', gu: 'સ્થૂળ', es: 'Obeso', fr: 'Obèse', de: 'Fettleibig'
  },

  // === WORKOUT PAGE ===
  fitnessGoal: {
    en: 'What\'s your fitness goal?', hi: 'आपका फिटनेस लक्ष्य क्या है?', hinglish: 'Tumhara fitness goal kya hai?',
    te: 'మీ ఫిట్‌నెస్ లక్ష్యం ఏమిటి?', gu: 'તમારું ફિટનેસ ધ્યેય શું છે?', es: '¿Cuál es tu objetivo de fitness?', fr: 'Quel est votre objectif de remise en forme ?', de: 'Was ist Ihr Fitnessziel?'
  },
  loseWeight: {
    en: 'Lose Weight', hi: 'वजन कम करें', hinglish: 'Weight lose karo',
    te: 'బరువు తగ్గించండి', gu: 'વજન ઘટાડો', es: 'Perder peso', fr: 'Perdre du poids', de: 'Gewicht verlieren'
  },
  gainWeight: {
    en: 'Gain Weight', hi: 'वजन बढ़ाएं', hinglish: 'Weight gain karo',
    te: 'బరువు పెంచండి', gu: 'વજન વધારો', es: 'Ganar peso', fr: 'Prendre du poids', de: 'Gewicht zunehmen'
  },
  maintainWeight: {
    en: 'Maintain Weight', hi: 'वजन बनाए रखें', hinglish: 'Weight maintain karo',
    te: 'బరువు నిర్వహించండి', gu: 'વજન જાળવો', es: 'Mantener peso', fr: 'Maintenir le poids', de: 'Gewicht halten'
  },
  weeklyWorkoutPlan: {
    en: 'Weekly Workout Plan', hi: 'साप्ताहिक कसरत योजना', hinglish: 'Weekly workout plan',
    te: 'వారపు వ్యాయామ ప్రణాళిక', gu: 'સાપ્તાહિક વર્કઆઉટ યોજના', es: 'Plan de entrenamiento semanal', fr: 'Plan d\'entraînement hebdomadaire', de: 'Wöchentlicher Trainingsplan'
  },
  weeklyDietPlan: {
    en: 'Weekly Diet Plan', hi: 'साप्ताहिक आहार योजना', hinglish: 'Weekly diet plan',
    te: 'వారపు ఆహార ప్రణాళిక', gu: 'સાપ્તાહિક આહાર યોજના', es: 'Plan de dieta semanal', fr: 'Plan de régime hebdomadaire', de: 'Wöchentlicher Ernährungsplan'
  },
  calorieEstimator: {
    en: 'AI Calorie Estimator', hi: 'एआई कैलोरी अनुमानक', hinglish: 'AI Calorie Estimator',
    te: 'AI క్యాలరీ అంచనాదారు', gu: 'AI કેલરી અંદાજક', es: 'Estimador de calorías IA', fr: 'Estimateur de calories IA', de: 'KI-Kalorienrechner'
  },
  calorieCalendar: {
    en: 'Calorie Calendar', hi: 'कैलोरी कैलेंडर', hinglish: 'Calorie Calendar',
    te: 'క్యాలరీ క్యాలెండర్', gu: 'કેલરી કેલેન્ડર', es: 'Calendario de calorías', fr: 'Calendrier des calories', de: 'Kalorienkalender'
  },

  // === MENTAL WELLNESS PAGE ===
  meditation: {
    en: 'Meditation', hi: 'ध्यान', hinglish: 'Meditation',
    te: 'ధ్యానం', gu: 'ધ્યાન', es: 'Meditación', fr: 'Méditation', de: 'Meditation'
  },
  breathingExercise: {
    en: 'Breathing Exercise', hi: 'साँस का व्यायाम', hinglish: 'Breathing exercise',
    te: 'శ్వాస వ్యాయామం', gu: 'શ્વાસ કસરત', es: 'Ejercicio de respiración', fr: 'Exercice de respiration', de: 'Atemübung'
  },
  journal: {
    en: 'Journal', hi: 'जर्नल', hinglish: 'Journal',
    te: 'ジャーナル', gu: 'જર્નલ', es: 'Diario', fr: 'Journal', de: 'Tagebuch'
  },
  gratitude: {
    en: 'Gratitude', hi: 'कृतज्ञता', hinglish: 'Gratitude',
    te: 'కృతజ్ఞత', gu: 'કૃતજ્ઞતા', es: 'Gratitud', fr: 'Gratitude', de: 'Dankbarkeit'
  },
  startMeditation: {
    en: 'Start Meditation', hi: 'ध्यान शुरू करें', hinglish: 'Meditation shuru karo',
    te: 'ధ్యానం ప్రారంభించండి', gu: 'ધ્યાન શરૂ કરો', es: 'Iniciar meditación', fr: 'Commencer la méditation', de: 'Meditation starten'
  },

  // === MENSTRUATION PAGE ===
  logPeriod: {
    en: 'Log Period', hi: 'पीरियड दर्ज करें', hinglish: 'Period log karo',
    te: 'పీరియడ్ లాగ్ చేయండి', gu: 'પીરિયડ લોગ કરો', es: 'Registrar período', fr: 'Enregistrer les règles', de: 'Periode eintragen'
  },
  cycleDay: {
    en: 'Cycle Day', hi: 'चक्र दिन', hinglish: 'Cycle day',
    te: 'చక్రం రోజు', gu: 'ચક્ર દિવસ', es: 'Día del ciclo', fr: 'Jour du cycle', de: 'Zyklustag'
  },
  nextPeriod: {
    en: 'Next Period', hi: 'अगला पीरियड', hinglish: 'Next period',
    te: 'తదుపరి పీరియడ్', gu: 'આગામી પીરિયડ', es: 'Próximo período', fr: 'Prochaines règles', de: 'Nächste Periode'
  },
  symptoms: {
    en: 'Symptoms', hi: 'लक्षण', hinglish: 'Symptoms',
    te: 'లక్షణాలు', gu: 'લક્ષણો', es: 'Síntomas', fr: 'Symptômes', de: 'Symptome'
  },
  insights: {
    en: 'Insights', hi: 'अंतर्दृष्टि', hinglish: 'Insights',
    te: 'అంతర్దృష్టులు', gu: 'આંતરદૃષ્ટિ', es: 'Información', fr: 'Aperçus', de: 'Einblicke'
  },
  comfort: {
    en: 'Comfort', hi: 'आराम', hinglish: 'Comfort',
    te: 'సుఖం', gu: 'આરામ', es: 'Confort', fr: 'Confort', de: 'Komfort'
  },
  selfCareTips: {
    en: 'Self-Care Tips', hi: 'सेल्फ-केयर टिप्स', hinglish: 'Self-care tips',
    te: 'స్వీయ-సంరక్షణ చిట్కాలు', gu: 'સ્વ-સંભાળ ટિપ્સ', es: 'Consejos de autocuidado', fr: 'Conseils d\'auto-soins', de: 'Selbstpflege-Tipps'
  },

  // === HABIT TRACKER PAGE ===
  createHabit: {
    en: 'Create New Habit', hi: 'नई आदत बनाएं', hinglish: 'Nayi habit banao',
    te: 'కొత్త అలవాటు సృష్టించండి', gu: 'નવી આદત બનાવો', es: 'Crear nuevo hábito', fr: 'Créer une nouvelle habitude', de: 'Neue Gewohnheit erstellen'
  },
  habitName: {
    en: 'Habit Name', hi: 'आदत का नाम', hinglish: 'Habit ka naam',
    te: 'అలవాటు పేరు', gu: 'આદતનું નામ', es: 'Nombre del hábito', fr: 'Nom de l\'habitude', de: 'Gewohnheitsname'
  },
  dailyGoal: {
    en: 'Daily Goal', hi: 'दैनिक लक्ष्य', hinglish: 'Daily goal',
    te: 'రోజువారీ లక్ష్యం', gu: 'દૈનિક ધ્યેય', es: 'Meta diaria', fr: 'Objectif quotidien', de: 'Tagesziel'
  },
  streak: {
    en: 'Streak', hi: 'लगातार', hinglish: 'Streak',
    te: 'స్ట్రీక్', gu: 'સ્ટ્રીક', es: 'Racha', fr: 'Série', de: 'Serie'
  },

  // === EMERGENCY PAGE ===
  addContact: {
    en: 'Add Contact', hi: 'संपर्क जोड़ें', hinglish: 'Contact add karo',
    te: 'సంప్రదింపు జోడించండి', gu: 'સંપર્ક ઉમેરો', es: 'Añadir contacto', fr: 'Ajouter un contact', de: 'Kontakt hinzufügen'
  },
  contactName: {
    en: 'Contact Name', hi: 'संपर्क का नाम', hinglish: 'Contact ka naam',
    te: 'సంప్రదింపు పేరు', gu: 'సంపర్કનું નામ', es: 'Nombre del contacto', fr: 'Nom du contact', de: 'Kontaktname'
  },
  phoneNumber: {
    en: 'Phone Number', hi: 'फोन नंबर', hinglish: 'Phone number',
    te: 'ఫోన్ నంబర్', gu: 'ફોન નંબર', es: 'Número de teléfono', fr: 'Numéro de téléphone', de: 'Telefonnummer'
  },
  relationship: {
    en: 'Relationship', hi: 'रिश्ता', hinglish: 'Relationship',
    te: 'సంబంధం', gu: 'સંબંધ', es: 'Relación', fr: 'Relation', de: 'Beziehung'
  },
  callNow: {
    en: 'Call Now', hi: 'अभी कॉल करें', hinglish: 'Abhi call karo',
    te: 'ఇప్పుడే కాల్ చేయండి', gu: 'હમણાં કૉલ કરો', es: 'Llamar ahora', fr: 'Appeler maintenant', de: 'Jetzt anrufen'
  },

  // === REPORT DECODER PAGE ===
  uploadReport: {
    en: 'Upload Report', hi: 'रिपोर्ट अपलोड करें', hinglish: 'Report upload karo',
    te: 'రిపోర్ట్ అప్‌లోడ్ చేయండి', gu: 'રિપોર્ટ અપલોડ કરો', es: 'Subir informe', fr: 'Télécharger le rapport', de: 'Bericht hochladen'
  },
  decodeReport: {
    en: 'Decode Report', hi: 'रिपोर्ट डिकोड करें', hinglish: 'Report decode karo',
    te: 'రిపోర్ట్ డీకోడ్ చేయండి', gu: 'રિપોર્ટ ડીકોડ કરો', es: 'Decodificar informe', fr: 'Décoder le rapport', de: 'Bericht decodieren'
  },
  medicalRecords: {
    en: 'Medical Records', hi: 'मेडिकल रिकॉर्ड', hinglish: 'Medical records',
    te: 'వైద్య రికార్డులు', gu: 'તબીબી રેકોર્ડ્સ', es: 'Registros médicos', fr: 'Dossiers médicaux', de: 'Medizinische Unterlagen'
  },
  selectLanguage: {
    en: 'Select Language', hi: 'भाषा चुनें', hinglish: 'Language chuno',
    te: 'భాష ఎంచుకోండి', gu: 'ભાષા પસંદ કરો', es: 'Seleccionar idioma', fr: 'Sélectionner la langue', de: 'Sprache auswählen'
  },

  // === NEARBY HOSPITALS PAGE ===
  searchHospitals: {
    en: 'Search hospitals...', hi: 'अस्पताल खोजें...', hinglish: 'Hospital search karo...',
    te: 'ఆసుపత్రులు శోధించండి...', gu: 'હોસ્પિટલ શોધો...', es: 'Buscar hospitales...', fr: 'Rechercher des hôpitaux...', de: 'Krankenhäuser suchen...'
  },
  directions: {
    en: 'Directions', hi: 'दिशाएं', hinglish: 'Directions',
    te: 'దిశలు', gu: 'દિશાઓ', es: 'Direcciones', fr: 'Itinéraire', de: 'Wegbeschreibung'
  },
  openNow: {
    en: 'Open Now', hi: 'अभी खुला है', hinglish: 'Abhi khula hai',
    te: 'ఇప్పుడు తెరిచి ఉంది', gu: 'હમણાં ખુલ્લું છે', es: 'Abierto ahora', fr: 'Ouvert maintenant', de: 'Jetzt geöffnet'
  },
  closed: {
    en: 'Closed', hi: 'बंद', hinglish: 'Band hai',
    te: 'మూసివేయబడింది', gu: 'બંધ', es: 'Cerrado', fr: 'Fermé', de: 'Geschlossen'
  },

  // === ACHIEVEMENTS PAGE ===
  totalBadges: {
    en: 'Total Badges', hi: 'कुल बैज', hinglish: 'Total badges',
    te: 'మొత్తం బ్యాడ్జ్‌లు', gu: 'કુલ બેજ', es: 'Insignias totales', fr: 'Total des badges', de: 'Gesamte Abzeichen'
  },
  unlocked: {
    en: 'Unlocked', hi: 'अनलॉक', hinglish: 'Unlocked',
    te: 'అన్‌లాక్', gu: 'અનલૉક', es: 'Desbloqueado', fr: 'Débloqué', de: 'Freigeschaltet'
  },
  locked: {
    en: 'Locked', hi: 'लॉक', hinglish: 'Locked',
    te: 'లాక్', gu: 'લૉક', es: 'Bloqueado', fr: 'Verrouillé', de: 'Gesperrt'
  },
  progress: {
    en: 'Progress', hi: 'प्रगति', hinglish: 'Progress',
    te: 'ప్రగతి', gu: 'પ્રગતિ', es: 'Progreso', fr: 'Progrès', de: 'Fortschritt'
  },

  // === LANDING / AUTH PAGE ===
  signIn: {
    en: 'Sign In', hi: 'साइन इन करें', hinglish: 'Sign in karo',
    te: 'సైన్ ఇన్', gu: 'સાઇન ઇન', es: 'Iniciar sesión', fr: 'Se connecter', de: 'Anmelden'
  },
  signUp: {
    en: 'Sign Up', hi: 'साइन अप करें', hinglish: 'Sign up karo',
    te: 'సైన్ అప్', gu: 'સાઇન અપ', es: 'Registrarse', fr: 'S\'inscrire', de: 'Registrieren'
  },
  email: {
    en: 'Email', hi: 'ईमेल', hinglish: 'Email',
    te: 'ఇమెయిల్', gu: 'ઈમેલ', es: 'Correo electrónico', fr: 'E-mail', de: 'E-Mail'
  },
  password: {
    en: 'Password', hi: 'पासवर्ड', hinglish: 'Password',
    te: 'పాస్‌వర్డ్', gu: 'પાસવર્ડ', es: 'Contraseña', fr: 'Mot de passe', de: 'Passwort'
  },
  forgotPassword: {
    en: 'Forgot Password?', hi: 'पासवर्ड भूल गए?', hinglish: 'Password bhool gaye?',
    te: 'పాస్‌వర్డ్ మర్చిపోయారా?', gu: 'પાસવર્ડ ભૂલી ગયા?', es: '¿Olvidaste tu contraseña?', fr: 'Mot de passe oublié ?', de: 'Passwort vergessen?'
  },
  signInWithGoogle: {
    en: 'Sign in with Google', hi: 'Google से साइन इन करें', hinglish: 'Google se sign in karo',
    te: 'Google తో సైన్ ఇన్ చేయండి', gu: 'Google સાથે સાઇન ઇન કરો', es: 'Iniciar sesión con Google', fr: 'Se connecter avec Google', de: 'Mit Google anmelden'
  },
  yourHealthCompanion: {
    en: 'Your Intelligent Health Companion', hi: 'आपका बुद्धिमान स्वास्थ्य साथी', hinglish: 'Aapka intelligent health companion',
    te: 'మీ తెలివైన ఆరోగ్య సహచరుడు', gu: 'તમારું બુદ્ધિશાળી આરોગ્ય સાથી', es: 'Tu compañero de salud inteligente', fr: 'Votre compagnon de santé intelligent', de: 'Ihr intelligenter Gesundheitsbegleiter'
  },

  // === WELCOME PAGE ===
  welcomeToArogya: {
    en: 'Welcome to Arogya Care', hi: 'आरोग्य केयर में आपका स्वागत है', hinglish: 'Arogya Care mein aapka swagat hai',
    te: 'ఆరోగ్య కేర్ కి స్వాగతం', gu: 'આરોગ્ય કેરમાં સ્વાગત છે', es: 'Bienvenido a Arogya Care', fr: 'Bienvenue chez Arogya Care', de: 'Willkommen bei Arogya Care'
  },
  getStarted: {
    en: 'Get Started', hi: 'शुरू करें', hinglish: 'Shuru karo',
    te: 'ప్రారంభించండి', gu: 'શરૂ કરો', es: 'Comenzar', fr: 'Commencer', de: 'Loslegen'
  },
  goToDashboard: {
    en: 'Go to Dashboard', hi: 'डैशबोर्ड पर जाएं', hinglish: 'Dashboard pe jao',
    te: 'డాష్‌బోర్డ్‌కి వెళ్ళండి', gu: 'ડેશબોર્ડ પર જાઓ', es: 'Ir al panel', fr: 'Aller au tableau de bord', de: 'Zum Dashboard gehen'
  },

  // === AI MOOD COMPANION ===
  howAreYou: {
    en: 'How are you feeling right now?', hi: 'अभी आप कैसा महसूस कर रहे हैं?', hinglish: 'Abhi aap kaisa feel kar rahe ho?',
    te: 'ఇప్పుడు మీరు ఎలా ఉన్నారు?', gu: 'હમણાં તમે કેવું અનુભવો છો?', es: '¿Cómo te sientes ahora mismo?', fr: 'Comment vous sentez-vous en ce moment ?', de: 'Wie fühlen Sie sich gerade?'
  },
  typeMessage: {
    en: 'Type a message...', hi: 'एक संदेश लिखें...', hinglish: 'Ek message likho...',
    te: 'సందేశం టైప్ చేయండి...', gu: 'સંદેશ લખો...', es: 'Escribe un mensaje...', fr: 'Tapez un message...', de: 'Nachricht eingeben...'
  },
  send: {
    en: 'Send', hi: 'भेजें', hinglish: 'Bhejo',
    te: 'పంపండి', gu: 'મોકલો', es: 'Enviar', fr: 'Envoyer', de: 'Senden'
  },

  // === SLEEP TRACKER ===
  sleepTracker: {
    en: 'Sleep Tracker', hi: 'नींद ट्रैकर', hinglish: 'Sleep Tracker',
    te: 'నిద్ర ట్రాకర్', gu: 'ઊંઘ ટ્રેકર', es: 'Seguimiento del sueño', fr: 'Suivi du sommeil', de: 'Schlaf-Tracker'
  },
  hoursSlept: {
    en: 'Hours Slept', hi: 'सोने के घंटे', hinglish: 'Kitne ghante soye',
    te: 'నిద్రించిన గంటలు', gu: 'ઊંઘના કલાકો', es: 'Horas dormidas', fr: 'Heures dormies', de: 'Geschlafene Stunden'
  },
  sleepQuality: {
    en: 'Sleep Quality', hi: 'नींद की गुणवत्ता', hinglish: 'Sleep quality',
    te: 'నిద్ర నాణ్యత', gu: 'ઊંઘની ગુણવત્તા', es: 'Calidad del sueño', fr: 'Qualité du sommeil', de: 'Schlafqualität'
  },

  // === STEPS TRACKER ===
  stepsTracker: {
    en: 'Steps Tracker', hi: 'कदम ट्रैकर', hinglish: 'Steps Tracker',
    te: 'అడుగుల ట్రాకర్', gu: 'ડગલાં ટ્રેકર', es: 'Seguimiento de pasos', fr: 'Suivi des pas', de: 'Schritte-Tracker'
  },
  totalSteps: {
    en: 'Total Steps', hi: 'कुल कदम', hinglish: 'Total steps',
    te: 'మొత్తం అడుగులు', gu: 'કુલ ડગલાં', es: 'Pasos totales', fr: 'Total des pas', de: 'Gesamte Schritte'
  },
  caloriesBurned: {
    en: 'Calories Burned', hi: 'कैलोरी जलाई', hinglish: 'Calories burn hui',
    te: 'కాలిన క్యాలరీలు', gu: 'બર્ન થયેલી કેલરી', es: 'Calorías quemadas', fr: 'Calories brûlées', de: 'Verbrannte Kalorien'
  },
  distance: {
    en: 'Distance', hi: 'दूरी', hinglish: 'Distance',
    te: 'దూరం', gu: 'અંતર', es: 'Distancia', fr: 'Distance', de: 'Entfernung'
  },

  // === SETTINGS ===
  settings: {
    en: 'Settings', hi: 'सेटिंग्स', hinglish: 'Settings',
    te: 'సెట్టింగ్‌లు', gu: 'સેટિંગ્સ', es: 'Configuración', fr: 'Paramètres', de: 'Einstellungen'
  },
  theme: {
    en: 'Theme', hi: 'थीम', hinglish: 'Theme',
    te: 'థీమ్', gu: 'થીમ', es: 'Tema', fr: 'Thème', de: 'Thema'
  },
  language: {
    en: 'Language', hi: 'भाषा', hinglish: 'Language',
    te: 'భాష', gu: 'ભાષા', es: 'Idioma', fr: 'Langue', de: 'Sprache'
  },
  notifications: {
    en: 'Notifications', hi: 'सूचनाएं', hinglish: 'Notifications',
    te: 'నోటిఫికేషన్లు', gu: 'સૂચનાઓ', es: 'Notificaciones', fr: 'Notifications', de: 'Benachrichtigungen'
  },
  profile: {
    en: 'Profile', hi: 'प्रोफ़ाइल', hinglish: 'Profile',
    te: 'ప్రొఫైల్', gu: 'પ્રોફાઇલ', es: 'Perfil', fr: 'Profil', de: 'Profil'
  },
  logout: {
    en: 'Logout', hi: 'लॉगआउट', hinglish: 'Logout',
    te: 'లాగ్ అవుట్', gu: 'ลૉગ આઉટ', es: 'Cerrar sesión', fr: 'Déconnexion', de: 'Abmelden'
  },
  // === LOGIN & AUTH FLOW ===
  verifyCode: {
    en: 'Verify Code', hi: 'कोड सत्यापित करें', hinglish: 'Code verify karo',
    te: 'కోడ్ ధృవీకరించండి', gu: 'કોડ ચકાસો', es: 'Verificar código', fr: 'Vérifier le code', de: 'Code verifizieren'
  },
  oneTimePassword: {
    en: 'One-Time Password', hi: 'एक बार का पासवर्ड (OTP)', hinglish: 'One-Time Password',
    te: 'వన్-టైమ్ పాస్‌వర్డ్', gu: 'વન-ટાઇમ પાસવર્ડ', es: 'Contraseña de un solo uso', fr: 'Mot de passe à usage unique', de: 'Einmalpasswort'
  },
  accessSecurely: {
    en: 'Access AROGYA CARE securely via mail link', hi: 'मेल लिंक के माध्यम से आरोग्य केयर को सुरक्षित रूप से एक्सेस करें', hinglish: 'Mail link ke through secure access karein',
    te: 'మెయిల్ లింక్ ద్వారా సురక్షితంగా ఆరోగ్యా కేర్‌ని యాక్సెస్ చేయండి', gu: 'મેઇલ લિંક દ્વારા આરોગ્ય કેર સુરક્ષિત રીતે એક્સેસ કરો', es: 'Acceda a AROGYA CARE de forma segura a través del enlace de correo', fr: 'Accédez à AROGYA CARE en toute sécurité via le lien e-mail', de: 'Greifen Sie sicher über den E-Mail-Link auf AROGYA CARE zu'
  },
  sendCode: {
    en: 'Send Code', hi: 'कोड भेजें', hinglish: 'Code bhejo',
    te: 'కోడ్ పంపండి', gu: 'કોડ મોકલો', es: 'Enviar código', fr: 'Envoyer le code', de: 'Code senden'
  },
  resetAccount: {
    en: 'Reset Account', hi: 'खाता रीसेट करें', hinglish: 'Account reset karo',
    te: 'ఖాతాను రీసెట్ చేయండి', gu: 'ખાતું రీસેટ કરો', es: 'Restablecer cuenta', fr: 'Réinitialiser le compte', de: 'Konto zurücksetzen'
  },
  receiveInstructions: {
    en: 'Receive password change instructions via email', hi: 'ईमेल के माध्यम से पासवर्ड बदलने के निर्देश प्राप्त करें', hinglish: 'Email ke through password reset instructions receive karein',
    te: 'ఇమెయిల్ ద్వారా పాస్‌వర్డ్ మార్పు సూచనలను స్వీకరించండి', gu: 'ઇમેઇલ દ્વારા પાસવર્ડ બદલવાની સૂચનાઓ મેળવો', es: 'Reciba instrucciones para cambiar la contraseña por correo electrónico', fr: 'Recevez les instructions de changement de mot de passe par e-mail', de: 'Erhalten Sie Anweisungen zur Passwortänderung per E-Mail'
  },
  sendLink: {
    en: 'Send Link', hi: 'लिंक भेजें', hinglish: 'Link bhejo',
    te: 'లింక్ పంపండి', gu: 'લિંક મોકલો', es: 'Enviar enlace', fr: 'Envoyer le lien', de: 'Link senden'
  },
  fullName: {
    en: 'Full Name', hi: 'पूरा नाम', hinglish: 'Pura Naam',
    te: 'పూర్తి పేరు', gu: 'પૂરું નામ', es: 'Nombre completo', fr: 'Nom complet', de: 'Vollständiger Name'
  },
  emailAddress: {
    en: 'Email Address', hi: 'ईमेल पता', hinglish: 'Email Address',
    te: 'ఇమెయిల్ చిరునామా', gu: 'ઇમેઇલ સરનામું', es: 'Dirección de correo', fr: 'Adresse e-mail', de: 'E-Mail-Adresse'
  },
  register: {
    en: 'Register', hi: 'पंजीकरण', hinglish: 'Register',
    te: 'నమోదు చేయండి', gu: 'રજીસ્ટર કરો', es: 'Registrarse', fr: 'S\'enregistrer', de: 'Registrieren'
  },
  registerAccount: {
    en: 'Register Account', hi: 'खाता पंजीकृत करें', hinglish: 'Account register karo',
    te: 'ఖాతాను నమోదు చేయండి', gu: 'ખાતું રજીસ્ટર કરો', es: 'Registrar cuenta', fr: 'Créer un compte', de: 'Konto registrieren'
  },
  other: {
    en: 'Other', hi: 'अन्य', hinglish: 'Other',
    te: 'ఇతర', gu: 'અન્ય', es: 'Otro', fr: 'Autre', de: 'Andere'
  },
  securityIndex: {
    en: 'Security Index', hi: 'सुरक्षा सूचकांक', hinglish: 'Security Index',
    te: 'భద్రతా సూచిక', gu: 'સુરક્ષા સૂચકાંક', es: 'Índice de seguridad', fr: 'Indice de sécurité', de: 'Sicherheitsindex'
  },
  iAmNotARobot: {
    en: 'I am not a robot', hi: 'मैं रोबोट नहीं हूँ', hinglish: 'Main robot nahi hoon',
    te: 'నేను రోబోట్‌ని కాదు', gu: 'હું રોબોટ નથી', es: 'No soy un robot', fr: 'Je ne suis pas un robot', de: 'Ich bin kein Roboter'
  },
  secureCaptcha: {
    en: 'Secure CAPTCHA', hi: 'सुरक्षित कैप्चा', hinglish: 'Secure CAPTCHA',
    te: 'సురक्षित కాప్చా', gu: 'સુરક્ષિત કેપ્ચા', es: 'CAPTCHA seguro', fr: 'CAPTCHA sécurisé', de: 'Sicheres CAPTCHA'
  },
  alternative: {
    en: 'Alternative', hi: 'वैकल्पिक', hinglish: 'Alternative',
    te: 'ప్రత్యామ్నాయం', gu: 'વૈકલ્પિક', es: 'Alternativa', fr: 'Alternative', de: 'Alternative'
  },
  emailVerificationOtp: {
    en: 'Email Verification OTP', hi: 'ईमेल सत्यापन ओटीपी', hinglish: 'Email OTP',
    te: 'ఇమెయిల్ ధృవీకరణ OTP', gu: 'ઇમેઇલ વેરિફિકેશન OTP', es: 'OTP de verificación de correo', fr: 'OTP de vérification d\'e-mail', de: 'E-Mail-Verifizierungs-OTP'
  },
  continueAsGuest: {
    en: 'Continue as Guest Explorer', hi: 'अतिथि अन्वेषक के रूप में जारी रखें', hinglish: 'Guest ke jaise continue karein',
    te: 'అతిథి అన్వేషకుడిగా కొనసాగండి', gu: 'અતિથિ અન્વેષક તરીકે ચાલુ રાખો', es: 'Continuar como Explorador Invitado', fr: 'Continuer en tant qu\'explorateur invité', de: 'Als Gast-Entdecker fortfahren'
  },
  humanVerification: {
    en: 'Human Verification', hi: 'मानव सत्यापन', hinglish: 'Human Verification',
    te: 'మానవ ధృవీకరణ', gu: 'માનవ ચકાసણી', es: 'Verificación humana', fr: 'Vérification humaine', de: 'Menschliche Verifizierung'
  },
  solveMathPuzzle: {
    en: 'Please solve the math puzzle below to confirm you are not an automated program.', hi: 'कृपया यह पुष्टि करने के लिए नीचे दिए गए गणित के पहेली को हल करें कि आप एक स्वचालित प्रोग्राम नहीं हैं।', hinglish: 'Confirm karne ke liye neeche ka math puzzle solve karein.',
    te: 'మీరు స్వయంచాలక ప్రోగ్రామ్ కాదని నిర్ధారించడానికి దయచేసి క్రింది గణిత పజిల్‌ను పరిష్కరించండి.', gu: 'તમે స్వચાલિત પ્રોગ્રામ નથી તેની ખાતરી કરવા માટે કૃપા કરીને નીચે આપેલ ગણિતની પઝલ હલ કરો.', es: 'Resuelva el rompecabezas matemático a continuación para confirmar que no es un programa automatizado.', fr: 'Veuillez résoudre le puzzle mathématique ci-dessous pour confirmer que vous n\'êtes pas un programme automatisé.', de: 'Bitte lösen Sie das mathematische Rätsel unten, um zu bestätigen, dass Sie kein automatisiertes Programm sind.'
  },
  enterSum: {
    en: 'Enter sum', hi: 'योग दर्ज करें', hinglish: 'Sum type karein',
    te: 'మొత్తాన్ని నమోదు చేయండి', gu: 'સરવાળો દાખલ કરો', es: 'Ingrese la suma', fr: 'Entrez la somme', de: 'Summe eingeben'
  },
  verifyAndProceed: {
    en: 'Verify & Proceed', hi: 'सत्यापित करें और आगे बढ़ें', hinglish: 'Verify aur aage badhein',
    te: 'ధృవీకరించి కొనసాగండి', gu: 'ચકાસો weekend આગળ વધો', es: 'Verificar y proceder', fr: 'Vérifier et continuer', de: 'Verifizieren & fortfahren'
  },
  incorrectAnswer: {
    en: 'Incorrect answer. Please try again.', hi: 'गलत उत्तर। कृपया पुनः प्रयास करें।', hinglish: 'Galat answer. Phir se try karein.',
    te: 'తప్పు సమాధానం. దయచేसी మళ్ళీ ప్రయత్నించండి.', gu: 'ખોટો જવાબ. કૃપા કરીને ફરી પ્રયાસ કરો.', es: 'Respuesta incorrecta. Inténtelo de nuevo.', fr: 'Réponse incorrecte. Veuillez réessayer.', de: 'Falsche Antwort. Bitte versuchen Sie es erneut.'
  },
  stayHydrated: {
    en: 'Stay hydrated and track your daily water consumption', hi: 'हाइड्रेटेड रहें और अपने दैनिक पानी की खपत को ट्रैक करें', hinglish: 'Hydrated rahein aur daily paani ka consumption track karein',
    te: 'హైడ్రేటెడ్‌గా ఉండండి మరియు మీ రోజువారీ నీటి వినియోగాన్ని ట్రాక్ చేయండి', gu: 'હાઇડ્રેટેડ રહો અને તમારા દૈનિક પાણીના વપરાશને ટ્રેક કરો', es: 'Manténgase hidratado y realice un seguimiento de su consumo diario de agua', fr: 'Restez hydraté et suivez votre consommation d\'eau quotidienne', de: 'Bleiben Sie hydriert und verfolgen Sie Ihren täglichen Wasserverbrauch'
  },
  lastUpdatedText: {
    en: 'Last updated', hi: 'अंतिम अपडेट', hinglish: 'Last updated',
    te: 'చివరిగా నవీకరించబడింది', gu: 'છેલ્લે અપડેટ કરેલ', es: 'Última actualización', fr: 'Dernière mise à jour', de: 'Zuletzt aktualisiert'
  },
  justNow: {
    en: 'Just now', hi: 'अभी-अभी', hinglish: 'Abhi-abhi',
    te: 'ఇప్పుడే', gu: 'હમણાં જ', es: 'Justo ahora', fr: 'À l\'instant', de: 'Gerade eben'
  },
  minAgo: {
    en: 'min ago', hi: 'मिनट पहले', hinglish: 'min pehle',
    te: 'నిమిషం క్రితం', gu: 'મિનિટ પહેલા', es: 'minutos antes', fr: 'il y a min', de: 'vor Min.'
  },
  hourAgo: {
    en: 'hour ago', hi: 'घंटे पहले', hinglish: 'hour pehle',
    te: 'గంట క్రితం', gu: 'કલાક પહેલા', es: 'horas antes', fr: 'il y a heure', de: 'vor Std.'
  },
  hoursAgo: {
    en: 'hours ago', hi: 'घंटे पहले', hinglish: 'hours pehle',
    te: 'గంటల క్రితం', gu: 'કલાકો પહેલા', es: 'horas antes', fr: 'il y a heures', de: 'vor Std.'
  },
  yesterday: {
    en: 'Yesterday', hi: 'कल', hinglish: 'Kal',
    te: 'నిన్న', gu: 'ગઈકાલે', es: 'Ayer', fr: 'Hier', de: 'Gestern'
  },
  dataSaved: {
    en: 'Data saved successfully', hi: 'डेटा सफलतापूर्वक सहेजा गया', hinglish: 'Data successfully save ho gaya',
    te: 'డేటా విజయవంతంగా సేవ్ చేయబడింది', gu: 'ડેટા સફળતાપૂર્વક સાચવવામાં આવ્યો', es: 'Datos guardados con éxito', fr: 'Données enregistrées avec succès', de: 'Daten erfolgreich gespeichert'
  },
  glassesConsumed: {
    en: 'glasses consumed', hi: 'गिलास पानी पिया', hinglish: 'glasses consumed',
    te: 'గ్లాసుల వినియోగం', gu: 'ગ્લાસ વપરાશ', es: 'vasos consumidos', fr: 'verres consommés', de: 'Gläser konsumiert'
  },
  addGlass: {
    en: 'Add Glass', hi: 'गिलास जोड़ें', hinglish: 'Glass add karein',
    te: 'గ్లాస్ జోడించండి', gu: 'ગ્લાસ ઉમેરો', es: 'Añadir vaso', fr: 'Ajouter un verre', de: 'Glas hinzufügen'
  },
  calendar: {
    en: 'Calendar', hi: 'कैलेंडर', hinglish: 'Calendar',
    te: 'క్యాలెండర్', gu: 'કેલેન્ડર', es: 'Calendario', fr: 'Calendrier', de: 'Kalender'
  },
  periodReminders: {
    en: 'Period Reminders', hi: 'मासिक धर्म अनुस्मारक', hinglish: 'Period Reminders',
    te: 'ఋతుచక్ర రిమైండర్లు', gu: 'માસિક ધર્મ રીમાઇન્ડર્સ', es: 'Recordatorios del período', fr: 'Rappels de règles', de: 'Periodenerinnerungen'
  },

  doctorBooking: {
    en: 'AI Doctor Booking', hi: 'एआई डॉक्टर बुकिंग', hinglish: 'AI Doctor Booking',
    te: 'AI డాక్టర్ బుకింగ్', gu: 'AI ડૉક્ટર બુકિંગ', es: 'Reserva de médicos IA', fr: 'Réservation de médecin IA', de: 'KI-Arztbuchung'
  },
  queueStatus: {
    en: 'Live Queue Status', hi: 'लाइव कतार स्थिति', hinglish: 'Live Queue Status',
    te: 'లైవ్ క్యూ స్థితి', gu: 'લાઈવ લાઈન સ્થિતિ', es: 'Estado de la cola en vivo', fr: "Statut de la file d'attente", de: 'Live-Warteschlangenstatus'
  },
  remainingSlots: {
    en: 'slots left', hi: 'स्लॉट शेष', hinglish: 'slots bache hain',
    te: 'స్లాట్లు మిగిలి ఉన్నాయి', gu: 'સ્લોટ બાકી છે', es: 'ranuras restantes', fr: 'créneaux restants', de: 'Plätze übrig'
  },
  lunchBreak: {
    en: 'Lunch Break', hi: 'लंच ब्रेक', hinglish: 'Lunch break',
    te: 'మధ్యాహ్న భోజన విరామం', gu: 'લંચ બ્રેક', es: 'Almuerzo', fr: 'Pause déjeuner', de: 'Mittagspause'
  },
  emergencyAway: {
    en: 'Away on emergency surgery', hi: 'आपातकालीन सर्जरी पर बाहर', hinglish: 'Emergency surgery pe gaye hain',
    te: 'అత్యవసర శస్త్రచికిత్స కోసం వెళ్లారు', gu: 'ઇમરજન્સી સર્જરી પર બહાર', es: 'Fuera por cirugía de emergencia', fr: "Parti pour chirurgie d'urgence", de: 'Wegen Notoperation abwesend'
  },
  contactAssistant: {
    en: 'Contact Assistant', hi: 'सहायक से संपर्क करें', hinglish: 'Assistant ko contact karein',
    te: 'സహాయకుడిని సంప్రదించండి', gu: 'સહાયકનો સંપર્ક કરો', es: 'Contactar asistente', fr: "Contacter l'assistant", de: 'Assistent kontaktieren'
  },
  contactReception: {
    en: 'Call Reception', hi: 'रिसेप्शन पर कॉल करें', hinglish: 'Reception pe call karein',
    te: 'రిసెప్షన్ కాల్ చేయండి', gu: 'રિસેપ્શન કૉલ કરો', es: 'Llamar recepción', fr: 'Appeler la réception', de: 'Rezeption anrufen'
  },
  noPaymentApp: {
    en: 'No advance payment is processed inside this app.', hi: 'इस ऐप के भीतर कोई अग्रिम भुगतान संसाधित नहीं किया जाता है।', hinglish: 'App me koi advance payment nahi li jaati.',
    te: 'ఈ యాప్‌లో ఎలాంటి ముందస్తు చెల్లింపు జరగదు.', gu: 'આ એપમાં કોઈ એડવાન્સ પેમેન્ટ લેવામાં આવતું નથી.', es: 'No se procesa ningún pago por adelantado dentro de esta aplicación.', fr: "Aucun paiement d'avance n'est traité dans cette application.", de: 'In dieser App wird keine Anzahlung verarbeitet.'
  },
  bookAppointment: {
    en: 'Book Appointment', hi: 'नियुक्ति बुक करें', hinglish: 'Appointment Book Karein',
    te: 'అపాయింట్‌మెంట్ బుక్ చేయండి', gu: 'એપોઇન્ટમેન્ટ બુક કરો', es: 'Reservar cita', fr: 'Prendre rendez-vous', de: 'Termin buchen'
  },
  currentPatient: {
    en: 'Current Patient Token', hi: 'वर्तमान रोगी टोकन', hinglish: 'Current Patient Token',
    te: 'ప్రస్తుత రోగి టోకెన్', gu: 'હાલના દર્દી ટોકન', es: 'Ficha del paciente actual', fr: 'Numéro du patient actuel', de: 'Aktuelle Patientenmarke'
  },
  waitingPatients: {
    en: 'Waiting Patients', hi: 'प्रतीक्षारत रोगी', hinglish: 'Waiting patients',
    te: 'వేచి ఉన్న రోగులు', gu: 'પ્રતીક્ષા કરતા દર્દીઓ', es: 'Pacientes en espera', fr: 'Patients en attente', de: 'Wartende Patienten'
  },
  avgWaitTime: {
    en: 'Est. Wait Time', hi: 'अनुमानित प्रतीक्षा समय', hinglish: 'Est. Wait Time',
    te: 'అంచనా వేచి ఉండే సమయం', gu: 'અંદાજિત રાહ જોવાનો સમય', es: 'Tiempo de espera est.', fr: "Temps d'attente est.", de: 'Geschätzte Wartezeit'
  },
};
