// Plik generowany przez tools/generuj-wbudowane.mjs — nie edytuj ręcznie.
/// <reference lib="dom" preserve="true" />
/// <reference lib="dom.iterable" preserve="true" />
/// <reference lib="dom.asynciterable" preserve="true" />
import type { ZPolami } from '@polishts/klucze';

declare global {
type OpcjeDodawaniaNasłuchuZdarzeń = AddEventListenerOptions;
type BłędyAdresu = AddressErrors;
type ParametryAesCbc = AesCbcParams;
type ParametryAesCtr = AesCtrParams;
type ParametryKluczaPochodnegoAes = AesDerivedKeyParams;
type ParametryAesGcm = AesGcmParams;
type AlgorytmKluczaAes = AesKeyAlgorithm;
type ParametryGenerowaniaKluczaAes = AesKeyGenParams;
type Algorytm = Algorithm;
type OpcjeAnalizatora = AnalyserOptions;
type UstawieniaZdarzeniaAnimacji = AnimationEventInit;
type UstawieniaZdarzeniaOdtwarzaniaAnimacji = AnimationPlaybackEventInit;
type OpcjePrzypisanychWęzłów = AssignedNodesOptions;
type OpcjeBuforaDźwięku = AudioBufferOptions;
type OpcjeŹródłaBuforaDźwięku = AudioBufferSourceOptions;
type KonfiguracjaDźwięku = AudioConfiguration;
type OpcjeKontekstuDźwięku = AudioContextOptions;
type OpcjeKopiowaniaDanychDźwiękowych = AudioDataCopyToOptions;
type UstawieniaDanychDźwiękowych = AudioDataInit;
type KonfiguracjaDekoderaDźwięku = AudioDecoderConfig;
type UstawieniaDekoderaDźwięku = AudioDecoderInit;
type ObsługiwaniePrzezDekoderDźwięku = AudioDecoderSupport;
type KonfiguracjaKoderaDźwięku = AudioEncoderConfig;
type UstawieniaKoderaDźwięku = AudioEncoderInit;
type ObsługiwaniePrzezKoderDźwięku = AudioEncoderSupport;
type OpcjeWęzłaDźwięku = AudioNodeOptions;
type UstawieniaZdarzeniaPrzetwarzaniaDźwięku = AudioProcessingEventInit;
type ZnacznikCzasuDźwięku = AudioTimestamp;
type OpcjeWęzłaMiniRobotnikaDźwięku = AudioWorkletNodeOptions;
type WejściaKlientaRozszerzeńUwierzytelniania = AuthenticationExtensionsClientInputs;
type WejściaKlientaRozszerzeńUwierzytelnianiaJSON = AuthenticationExtensionsClientInputsJSON;
type WyjściaKlientaRozszerzeńUwierzytelniania = AuthenticationExtensionsClientOutputs;
type WejściaDużychDanychBinarnychRozszerzeńUwierzytelniania = AuthenticationExtensionsLargeBlobInputs;
type WejściaDużychDanychBinarnychRozszerzeńUwierzytelnianiaJSON = AuthenticationExtensionsLargeBlobInputsJSON;
type WyjściaDużychDanychBinarnychRozszerzeńUwierzytelniania = AuthenticationExtensionsLargeBlobOutputs;
type WejściaPRFRozszerzeńUwierzytelniania = AuthenticationExtensionsPRFInputs;
type WejściaPRFRozszerzeńUwierzytelnianiaJSON = AuthenticationExtensionsPRFInputsJSON;
type WyjściaPRFRozszerzeńUwierzytelniania = AuthenticationExtensionsPRFOutputs;
type WartościPRFRozszerzeńUwierzytelniania = AuthenticationExtensionsPRFValues;
type WartościPRFRozszerzeńUwierzytelnianiaJSON = AuthenticationExtensionsPRFValuesJSON;
type KryteriaWyboruUwierzytelniacza = AuthenticatorSelectionCriteria;
type KonfiguracjaKoderaAvc = AvcEncoderConfig;
type OpcjeFiltruBikwadratowego = BiquadFilterOptions;
type UstawieniaZdarzeniaDanychBinarnych = BlobEventInit;
type ZestawWłaściwościDanychBinarnych = BlobPropertyBag;
type OpcjeSkładnikaMacierzyCSS = CSSMatrixComponentOptions;
type TypLiczbowyCSS = CSSNumericType;
type UstawieniaArkuszaStylówCSS = CSSStyleSheetInit;
type OpcjeZapytaniaPamięciPodręcznej = CacheQueryOptions;
type UstawieniaKontekstuRenderowaniaPłótna2D = CanvasRenderingContext2DSettings;
type OpcjePozycjiKursoraTekstowegoZPunktu = CaretPositionFromPointOptions;
type OpcjeScalaniaKanałów = ChannelMergerOptions;
type OpcjeRozdzielaniaKanałów = ChannelSplitterOptions;
type OpcjeSprawdzaniaWidoczności = CheckVisibilityOptions;
type OpcjeZapytaniaKlientów = ClientQueryOptions;
type UstawieniaZdarzeniaSchowka = ClipboardEventInit;
type OpcjeElementuSchowka = ClipboardItemOptions;
type UstawieniaZdarzeniaZamknięcia = CloseEventInit;
type UstawieniaZdarzeniaKompozycji = CompositionEventInit;
type ObliczoneUstawieniaCzasoweEfektu = ComputedEffectTiming;
type ObliczonaKlatkaKluczowa = ComputedKeyframe;
type OpcjeStałegoŹródła = ConstantSourceOptions;
type ParametryOgraniczeniaLogicznego = ConstrainBooleanParameters;
type ParametryOgraniczeniaCiąguDOM = ConstrainDOMStringParameters;
type ZakresOgraniczeniaZmiennoprzecinkowego = ConstrainDoubleRange;
type ZakresOgraniczeniaCałkowitegoBezZnaku = ConstrainULongRange;
type UstawieniaZdarzeniaZmianyStanuAutomatycznejWidocznościTreści = ContentVisibilityAutoStateChangeEventInit;
type OpcjeSplotu = ConvolverOptions;
type UstawieniaZdarzeniaZmianyCiasteczek = CookieChangeEventInit;
type UstawieniaCiasteczka = CookieInit;
type ElementListyCiasteczek = CookieListItem;
type OpcjeKasowaniaZMagazynuCiasteczek = CookieStoreDeleteOptions;
type OpcjePobieraniaZMagazynuCiasteczek = CookieStoreGetOptions;
type OpcjeTworzeniaPoświadczenia = CredentialCreationOptions;
type WyjścieWłaściwościPoświadczenia = CredentialPropertiesOutput;
type OpcjeŻądaniaPoświadczenia = CredentialRequestOptions;
type ParaKluczyKryptograficznych = CryptoKeyPair;
type UstawieniaWłasnegoZdarzenia<T = any> = CustomEventInit<T>;
type UstawieniaMacierzyDOM2D = DOMMatrix2DInit;
type UstawieniaMacierzyDOM = DOMMatrixInit;
type UstawieniaPunktuDOM = DOMPointInit;
type UstawieniaCzworokątaDOM = DOMQuadInit;
type UstawieniaProstokątaDOM = DOMRectInit;
type OpcjeOpóźnienia = DelayOptions;
type UstawieniaPrzyspieszeniaZdarzeniaRuchuUrządzenia = DeviceMotionEventAccelerationInit;
type UstawieniaZdarzeniaRuchuUrządzenia = DeviceMotionEventInit;
type UstawieniaTempaObrotuZdarzeniaRuchuUrządzenia = DeviceMotionEventRotationRateInit;
type UstawieniaZdarzeniaOrientacjiUrządzenia = DeviceOrientationEventInit;
type OpcjeStrumieniaMediówEkranu = DisplayMediaStreamOptions;
type OpcjeOsiCzasuDokumentu = DocumentTimelineOptions;
type ZakresZmiennoprzecinkowy = DoubleRange;
type UstawieniaZdarzeniaPrzeciągania = DragEventInit;
type OpcjeKompresoraDynamiki = DynamicsCompressorOptions;
type AlgorytmKluczaEc = EcKeyAlgorithm;
type ParametryGenerowaniaKluczaEc = EcKeyGenParams;
type ParametryImportuKluczaEc = EcKeyImportParams;
type ParametryWyprowadzaniaKluczaEcdh = EcdhKeyDeriveParams;
type ParametryEcdsa = EcdsaParams;
type UstawieniaCzasoweEfektu = EffectTiming;
type OpcjeTworzeniaElementu = ElementCreationOptions;
type OpcjeDefinicjiElementu = ElementDefinitionOptions;
type UstawieniaZakodowanegoFragmentuDźwięku = EncodedAudioChunkInit;
type MetadaneZakodowanegoFragmentuDźwięku = EncodedAudioChunkMetadata;
type UstawieniaZakodowanegoFragmentuWideo = EncodedVideoChunkInit;
type MetadaneZakodowanegoFragmentuWideo = EncodedVideoChunkMetadata;
type UstawieniaZdarzeniaBłędu = ErrorEventInit;
type UstawieniaZdarzenia = EventInit;
type OpcjeSłuchaczaZdarzeń = EventListenerOptions;
type UstawieniaModyfikatorówZdarzenia = EventModifierInit;
type UstawieniaŹródłaZdarzeń = EventSourceInit;
type ZestawWłaściwościPliku = FilePropertyBag;
type OpcjeTworzeniaZapisywalnegoWSystemiePlików = FileSystemCreateWritableOptions;
type FlagiSystemuPlików = FileSystemFlags;
type OpcjePobieraniaKataloguSystemuPlików = FileSystemGetDirectoryOptions;
type OpcjePobieraniaPlikuSystemuPlików = FileSystemGetFileOptions;
type OpcjeUsuwaniaZSystemuPlików = FileSystemRemoveOptions;
type UstawieniaZdarzeniaFokusu = FocusEventInit;
type OpcjeFokusu = FocusOptions;
type DeskryptoryKrojuCzcionki = FontFaceDescriptors;
type UstawieniaZdarzeniaŁadowaniaZbioruKrojówCzcionek = FontFaceSetLoadEventInit;
type UstawieniaZdarzeniaDanychFormularza = FormDataEventInit;
type OpcjePełnegoEkranu = FullscreenOptions;
type OpcjeWzmocnienia = GainOptions;
type ParametryEfektuPada = GamepadEffectParameters;
type UstawieniaZdarzeniaPada = GamepadEventInit;
type OpcjePobieraniaAnimacji = GetAnimationsOptions;
type OpcjePobieraniaZłożonychZakresów = GetComposedRangesOptions;
type OpcjePobieraniaHTML = GetHTMLOptions;
type OpcjePobieraniaPowiadomień = GetNotificationOptions;
type OpcjePobieraniaWęzłaGłównego = GetRootNodeOptions;
type UstawieniaZdarzeniaZmianyFragmentuAdresu = HashChangeEventInit;
type ParametryHkdf = HkdfParams;
type ParametryImportuHmac = HmacImportParams;
type AlgorytmKluczaHmac = HmacKeyAlgorithm;
type ParametryGenerowaniaKluczaHmac = HmacKeyGenParams;
type InformacjeOBazieDanychIDB = IDBDatabaseInfo;
type ParametryIndeksuIDB = IDBIndexParameters;
type ParametryMagazynuObiektówIDB = IDBObjectStoreParameters;
type OpcjeTransakcjiIDB = IDBTransactionOptions;
type UstawieniaZdarzeniaZmianyWersjiIDB = IDBVersionChangeEventInit;
type OpcjeFiltruIIR = IIRFilterOptions;
type OpcjeŻądaniaBezczynności = IdleRequestOptions;
type OpcjeBitmapyObrazu = ImageBitmapOptions;
type UstawieniaKontekstuRenderowaniaBitmapyObrazu = ImageBitmapRenderingContextSettings;
type UstawieniaDanychObrazu = ImageDataSettings;
type OpcjeDekodowaniaObrazu = ImageDecodeOptions;
type WynikDekodowaniaObrazu = ImageDecodeResult;
type UstawieniaDekoderaObrazu = ImageDecoderInit;
type OpcjeKodowaniaObrazu = ImageEncodeOptions;
type OpcjeImportuWęzła = ImportNodeOptions;
type UstawieniaZdarzeniaWejścia = InputEventInit;
type UstawieniaObserwatoraPrzecięć = IntersectionObserverInit;
type KluczWebowyJSON = JsonWebKey;
type AlgorytmKlucza = KeyAlgorithm;
type KonfiguracjaŚcieżkiSystemuKluczy = KeySystemTrackConfiguration;
type UstawieniaZdarzeniaKlawiatury = KeyboardEventInit;
type KlatkaKluczowa = Keyframe;
type OpcjeAnimacjiKlatekKluczowych = KeyframeAnimationOptions;
type OpcjeEfektuKlatekKluczowych = KeyframeEffectOptions;
type InformacjeOBlokadzie = LockInfo;
type MigawkaMenedżeraBlokad = LockManagerSnapshot;
type OpcjeBlokady = LockOptions;
type UstawieniaZdarzeniaPołączeniaMIDI = MIDIConnectionEventInit;
type UstawieniaZdarzeniaWiadomościMIDI = MIDIMessageEventInit;
type OpcjeMIDI = MIDIOptions;
type InformacjeODekodowaniuMożliwościMediów = MediaCapabilitiesDecodingInfo;
type InformacjeOKodowaniuMożliwościMediów = MediaCapabilitiesEncodingInfo;
type InformacjeOMożliwościachMediów = MediaCapabilitiesInfo;
type KonfiguracjaSystemuKluczyMożliwościMediów = MediaCapabilitiesKeySystemConfiguration;
type KonfiguracjaMediów = MediaConfiguration;
type KonfiguracjaDekodowaniaMediów = MediaDecodingConfiguration;
type OpcjeŹródłaDźwiękuElementuMediów = MediaElementAudioSourceOptions;
type KonfiguracjaKodowaniaMediów = MediaEncodingConfiguration;
type UstawieniaZdarzeniaZaszyfrowanychMediów = MediaEncryptedEventInit;
type ObrazMediów = MediaImage;
type UstawieniaZdarzeniaWiadomościKluczaMediów = MediaKeyMessageEventInit;
type KonfiguracjaSystemuKluczyMediów = MediaKeySystemConfiguration;
type MożliwośćMedialnaSystemuKluczyMediów = MediaKeySystemMediaCapability;
type PolitykaKluczyMediów = MediaKeysPolicy;
type UstawieniaMetadanychMediów = MediaMetadataInit;
type StanPozycjiMediów = MediaPositionState;
type UstawieniaZdarzeniaListyZapytańOMedia = MediaQueryListEventInit;
type OpcjeRejestratoraMediów = MediaRecorderOptions;
type SzczegółyAkcjiSesjiMediów = MediaSessionActionDetails;
type ZakresUstawieńMediów = MediaSettingsRange;
type OpcjeŹródłaDźwiękuStrumieniaMediów = MediaStreamAudioSourceOptions;
type OgraniczeniaStrumieniaMediów = MediaStreamConstraints;
type UstawieniaZdarzeniaŚcieżkiStrumieniaMediów = MediaStreamTrackEventInit;
type MożliwościŚcieżkiMediów = MediaTrackCapabilities;
type ZestawOgraniczeńŚcieżkiMediów = MediaTrackConstraintSet;
type OgraniczeniaŚcieżkiMediów = MediaTrackConstraints;
type UstawieniaŚcieżkiMediów = MediaTrackSettings;
type ObsługiwaneOgraniczeniaŚcieżkiMediów = MediaTrackSupportedConstraints;
type UstawieniaZdarzeniaWiadomości<T = any> = MessageEventInit<T>;
type UstawieniaZdarzeniaMyszy = MouseEventInit;
type OpcjeZapytaniaWieluPamięciPodręcznych = MultiCacheQueryOptions;
type UstawieniaObserwatoraMutacji = MutationObserverInit;
type StanWstępnegoŁadowaniaNawigacji = NavigationPreloadState;
type OpcjePowiadomienia = NotificationOptions;
type UstawieniaZdarzeniaZakończeniaDźwiękuOffline = OfflineAudioCompletionEventInit;
type OpcjeKontekstuDźwiękuOffline = OfflineAudioContextOptions;
type OpcjonalneUstawieniaCzasoweEfektu = OptionalEffectTiming;
type KonfiguracjaKoderaOpus = OpusEncoderConfig;
type OpcjeOscylatora = OscillatorOptions;
type UstawieniaZdarzeniaOdsłonięciaStrony = PageRevealEventInit;
type UstawieniaZdarzeniaPodmianyStrony = PageSwapEventInit;
type UstawieniaZdarzeniaPrzejściaStrony = PageTransitionEventInit;
type OpcjePanoramowania = PannerOptions;
type BłędyPłatnika = PayerErrors;
type KwotaWalutowaPłatności = PaymentCurrencyAmount;
type BazoweSzczegółyPłatności = PaymentDetailsBase;
type UstawieniaSzczegółówPłatności = PaymentDetailsInit;
type ModyfikatorSzczegółówPłatności = PaymentDetailsModifier;
type AktualizacjaSzczegółówPłatności = PaymentDetailsUpdate;
type PozycjaPłatności = PaymentItem;
type UstawieniaZdarzeniaZmianyMetodyPłatności = PaymentMethodChangeEventInit;
type DaneMetodyPłatności = PaymentMethodData;
type OpcjePłatności = PaymentOptions;
type UstawieniaZdarzeniaAktualizacjiŻądaniaPłatności = PaymentRequestUpdateEventInit;
type OpcjaDostawyPłatności = PaymentShippingOption;
type BłędyWalidacjiPłatności = PaymentValidationErrors;
type ParametryPbkdf2 = Pbkdf2Params;
type OpcjeZnacznikaWydajności = PerformanceMarkOptions;
type OpcjeMiaryWydajności = PerformanceMeasureOptions;
type UstawieniaObserwatoraWydajności = PerformanceObserverInit;
type OgraniczeniaFaliOkresowej = PeriodicWaveConstraints;
type OpcjeFaliOkresowej = PeriodicWaveOptions;
type DeskryptorUprawnienia = PermissionDescriptor;
type MożliwościZdjęć = PhotoCapabilities;
type UstawieniaZdjęć = PhotoSettings;
type UstawieniaZdarzeniaObrazuWObrazie = PictureInPictureEventInit;
type UkładPłaszczyzny = PlaneLayout;
type UstawieniaZdarzeniaWskaźnika = PointerEventInit;
type OpcjeBlokadyWskaźnika = PointerLockOptions;
type UstawieniaZdarzeniaZmianyStanuHistorii = PopStateEventInit;
type OpcjePozycji = PositionOptions;
type UstawieniaZdarzeniaPostępu = ProgressEventInit;
type UstawieniaZdarzeniaOdrzuceniaObietnicy = PromiseRejectionEventInit;
type DefinicjaWłaściwości = PropertyDefinition;
type KlatkiKluczoweIndeksowaneWłaściwościami = PropertyIndexedKeyframes;
type OpcjeTworzeniaPoświadczeniaKluczaPublicznego = PublicKeyCredentialCreationOptions;
type OpcjeTworzeniaPoświadczeniaKluczaPublicznegoJSON = PublicKeyCredentialCreationOptionsJSON;
type DeskryptorPoświadczeniaKluczaPublicznego = PublicKeyCredentialDescriptor;
type DeskryptorPoświadczeniaKluczaPublicznegoJSON = PublicKeyCredentialDescriptorJSON;
type PodmiotPoświadczeniaKluczaPublicznego = PublicKeyCredentialEntity;
type ParametryPoświadczeniaKluczaPublicznego = PublicKeyCredentialParameters;
type OpcjeŻądaniaPoświadczeniaKluczaPublicznego = PublicKeyCredentialRequestOptions;
type OpcjeŻądaniaPoświadczeniaKluczaPublicznegoJSON = PublicKeyCredentialRequestOptionsJSON;
type PodmiotStronyUfającejPoświadczeniaKluczaPublicznego = PublicKeyCredentialRpEntity;
type PodmiotUżytkownikaPoświadczeniaKluczaPublicznego = PublicKeyCredentialUserEntity;
type PodmiotUżytkownikaPoświadczeniaKluczaPublicznegoJSON = PublicKeyCredentialUserEntityJSON;
type SubskrypcjaPushJSON = PushSubscriptionJSON;
type UstawieniaOpcjiSubskrypcjiPush = PushSubscriptionOptionsInit;
type StrategiaKolejkowania<T = any> = QueuingStrategy<T>;
type UstawieniaStrategiiKolejkowania = QueuingStrategyInit;
type OpcjeOdpowiedziRTC = RTCAnswerOptions;
type WygaśnięcieCertyfikatuRTC = RTCCertificateExpiration;
type KonfiguracjaRTC = RTCConfiguration;
type UstawieniaZdarzeniaZmianyTonuDTMFRTC = RTCDTMFToneChangeEventInit;
type UstawieniaZdarzeniaKanałuDanychRTC = RTCDataChannelEventInit;
type UstawieniaKanałuDanychRTC = RTCDataChannelInit;
type OdciskPalcaDtlsRTC = RTCDtlsFingerprint;
type MetadaneZakodowanejRamkiDźwiękuRTC = RTCEncodedAudioFrameMetadata;
type MetadaneZakodowanejRamkiRTC = RTCEncodedFrameMetadata;
type MetadaneZakodowanejRamkiWideoRTC = RTCEncodedVideoFrameMetadata;
type UstawieniaZdarzeniaBłęduRTC = RTCErrorEventInit;
type UstawieniaBłęduRTC = RTCErrorInit;
type UstawieniaKandydataIceRTC = RTCIceCandidateInit;
type StatystykiParyKandydatówIceRTC = RTCIceCandidatePairStats;
type SerwerIceRTC = RTCIceServer;
type StatystykiPrzychodzącegoStrumieniaRtpRTC = RTCInboundRtpStreamStats;
type UstawieniaLokalnegoKandydataIceRTC = RTCLocalIceCandidateInit;
type UstawieniaLokalnegoOpisuSesjiRTC = RTCLocalSessionDescriptionInit;
type OpcjeOfertyIOdpowiedziRTC = RTCOfferAnswerOptions;
type OpcjeOfertyRTC = RTCOfferOptions;
type StatystykiWychodzącegoStrumieniaRtpRTC = RTCOutboundRtpStreamStats;
type UstawieniaZdarzeniaBłęduIcePołączeniaRównorzędnegoRTC = RTCPeerConnectionIceErrorEventInit;
type UstawieniaZdarzeniaIcePołączeniaRównorzędnegoRTC = RTCPeerConnectionIceEventInit;
type StatystykiOdebranegoStrumieniaRtpRTC = RTCReceivedRtpStreamStats;
type ParametryRtcpRTC = RTCRtcpParameters;
type MożliwościRtpRTC = RTCRtpCapabilities;
type KodekRtpRTC = RTCRtpCodec;
type ParametryKodekaRtpRTC = RTCRtpCodecParameters;
type ParametryKodowaniaRtpRTC = RTCRtpCodingParameters;
type ŹródłoWspółtworząceRtpRTC = RTCRtpContributingSource;
type ParametryEnkodowaniaRtpRTC = RTCRtpEncodingParameters;
type MożliwośćRozszerzeniaNagłówkaRtpRTC = RTCRtpHeaderExtensionCapability;
type ParametryRozszerzeniaNagłówkaRtpRTC = RTCRtpHeaderExtensionParameters;
type ParametryRtpRTC = RTCRtpParameters;
type ParametryOdbioruRtpRTC = RTCRtpReceiveParameters;
type ParametryWysyłaniaRtpRTC = RTCRtpSendParameters;
type StatystykiStrumieniaRtpRTC = RTCRtpStreamStats;
type ŹródłoSynchronizacjiRtpRTC = RTCRtpSynchronizationSource;
type UstawieniaNadajnikaOdbiornikaRtpRTC = RTCRtpTransceiverInit;
type StatystykiWysłanegoStrumieniaRtpRTC = RTCSentRtpStreamStats;
type UstawieniaOpisuSesjiRTC = RTCSessionDescriptionInit;
type OpcjeUstawianiaParametrówRTC = RTCSetParameterOptions;
type StatystykiRTC = RTCStats;
type UstawieniaZdarzeniaŚcieżkiRTC = RTCTrackEventInit;
type StatystykiTransportuRTC = RTCTransportStats;
type OpcjePobieraniaCzytnikaCzytelnegoStrumienia = ReadableStreamGetReaderOptions;
type OpcjeIteratoraCzytelnegoStrumienia = ReadableStreamIteratorOptions;
type WynikZakończonegoOdczytuCzytelnegoStrumienia<T> = ReadableStreamReadDoneResult<T>;
type WynikOdczytuWartościCzytelnegoStrumienia<T> = ReadableStreamReadValueResult<T>;
type ParaCzytelnyZapisywalny<R = any, W = any> = ReadableWritablePair<R, W>;
type OpcjeRejestracji = RegistrationOptions;
type OpcjeObserwatoraRaportowania = ReportingObserverOptions;
type UstawieniaŻądania = RequestInit;
type OpcjeObserwatoraRozmiaru = ResizeObserverOptions;
type UstawieniaOdpowiedzi = ResponseInit;
type ParametryImportuRsaZeSkrótem = RsaHashedImportParams;
type AlgorytmKluczaRsaZeSkrótem = RsaHashedKeyAlgorithm;
type ParametryGenerowaniaKluczaRsaZeSkrótem = RsaHashedKeyGenParams;
type AlgorytmKluczaRsa = RsaKeyAlgorithm;
type ParametryGenerowaniaKluczaRsa = RsaKeyGenParams;
type ParametryRsaOaep = RsaOaepParams;
type InformacjeOPozostałychLiczbachPierwszychRsa = RsaOtherPrimesInfo;
type ParametryRsaPss = RsaPssParams;
type OpcjeProstokątaOgraniczającegoSVG = SVGBoundingBoxOptions;
type OpcjePrzewijaniaDoWidoku = ScrollIntoViewOptions;
type OpcjePrzewijania = ScrollOptions;
type OpcjePrzewijaniaDo = ScrollToOptions;
type UstawieniaZdarzeniaNaruszeniaPolitykiBezpieczeństwa = SecurityPolicyViolationEventInit;
type UstawieniaKorzeniaCienia = ShadowRootInit;
type DaneDoUdostępnienia = ShareData;
type UstawieniaZdarzeniaBłęduSyntezyMowy = SpeechSynthesisErrorEventInit;
type UstawieniaZdarzeniaSyntezyMowy = SpeechSynthesisEventInit;
type OpcjeRozpoczęciaPrzejściaWidoku = StartViewTransitionOptions;
type UstawieniaZakresuStatycznego = StaticRangeInit;
type OpcjePanoramowaniaStereo = StereoPannerOptions;
type SzacunekMagazynu = StorageEstimate;
type UstawieniaZdarzeniaMagazynu = StorageEventInit;
type OpcjePotokowaniaStrumienia = StreamPipeOptions;
type OpcjeSerializacjiStrukturalnej = StructuredSerializeOptions;
type UstawieniaZdarzeniaWysłania = SubmitEventInit;
type OpcjeDekodowaniaTekstuStrumieniowego = TextDecodeOptions;
type OpcjeDekoderaTekstu = TextDecoderOptions;
type WynikKodowaniaTekstuDoBufora = TextEncoderEncodeIntoResult;
type UstawieniaZdarzeniaPrzełączenia = ToggleEventInit;
type UstawieniaZdarzeniaDotyku = TouchEventInit;
type UstawieniaDotyku = TouchInit;
type UstawieniaZdarzeniaŚcieżki = TrackEventInit;
type Przekształcacz<I = any, O = any> = Transformer<I, O>;
type UstawieniaZdarzeniaPrzejścia = TransitionEventInit;
type UstawieniaZdarzeniaUI = UIEventInit;
type ZakresCałkowityBezZnaku = ULongRange;
type BazoweŹródłoBajtów = UnderlyingByteSource;
type BazoweDomyślneŹródło<R = any> = UnderlyingDefaultSource<R>;
type BazoweUjście<W = any> = UnderlyingSink<W>;
type BazoweŹródło<R = any> = UnderlyingSource<R>;
type FlagiStanuPoprawności = ValidityStateFlags;
type UstawieniaPrzestrzeniBarwWideo = VideoColorSpaceInit;
type KonfiguracjaWideo = VideoConfiguration;
type KonfiguracjaDekoderaWideo = VideoDecoderConfig;
type UstawieniaDekoderaWideo = VideoDecoderInit;
type ObsługiwaniePrzezDekoderWideo = VideoDecoderSupport;
type KonfiguracjaKoderaWideo = VideoEncoderConfig;
type OpcjeKodowaniaKoderaWideo = VideoEncoderEncodeOptions;
type OpcjeKodowaniaKoderaWideoDlaAvc = VideoEncoderEncodeOptionsForAvc;
type UstawieniaKoderaWideo = VideoEncoderInit;
type ObsługiwaniePrzezKoderWideo = VideoEncoderSupport;
type UstawieniaBuforaKlatkiWideo = VideoFrameBufferInit;
type MetadaneZwrotnejKlatkiWideo = VideoFrameCallbackMetadata;
type OpcjeKopiowaniaKlatkiWideo = VideoFrameCopyToOptions;
type UstawieniaKlatkiWideo = VideoFrameInit;
type OpcjeKształtowaniaFali = WaveShaperOptions;
type AtrybutyKontekstuWebGL = WebGLContextAttributes;
type UstawieniaZdarzeniaKontekstuWebGL = WebGLContextEventInit;
type InformacjeOZamknięciuTransportuSieciowego = WebTransportCloseInfo;
type OpcjeBłęduTransportuSieciowego = WebTransportErrorOptions;
type SkrótTransportuSieciowego = WebTransportHash;
type OpcjeTransportuSieciowego = WebTransportOptions;
type OpcjeWysyłaniaTransportuSieciowego = WebTransportSendOptions;
type OpcjeStrumieniaWysyłaniaTransportuSieciowego = WebTransportSendStreamOptions;
type UstawieniaZdarzeniaKółka = WheelEventInit;
type OpcjeWysyłaniaWiadomościOkna = WindowPostMessageOptions;
type OpcjeRobotnika = WorkerOptions;
type OpcjeMiniRobotnika = WorkletOptions;
type ParametryZapisu = WriteParams;
type FiltrWęzłów = NodeFilter;
type RozwiązywaczPrzestrzeniNazwXPath = XPathNSResolver;
type DomieszkaARIA = ARIAMixin;
type MapaZdarzeńSygnałuPrzerwania = AbortSignalEventMap;
type SygnałPrzerwania = AbortSignal;
type ZakresAbstrakcyjny = AbstractRange;
type MapaZdarzeńRobotnikaAbstrakcyjnego = AbstractWorkerEventMap;
type RobotnikAbstrakcyjny = AbstractWorker;
type WęzełAnalizatora = AnalyserNode;
type Animowalny = Animatable;
type MapaZdarzeńAnimacji = AnimationEventMap;
type Animacja = Animation;
type EfektAnimacji = AnimationEffect;
type ZdarzenieAnimacji = AnimationEvent;
type DostawcaKlatekAnimacji = AnimationFrameProvider;
type ZdarzenieOdtwarzaniaAnimacji = AnimationPlaybackEvent;
type OśCzasuAnimacji = AnimationTimeline;
type AtrybutDOM = Attr;
type BuforDźwięku = AudioBuffer;
type WęzełŹródłaBuforaDźwięku = AudioBufferSourceNode;
type KontekstDźwięku = AudioContext;
type DaneDźwiękowe = AudioData;
type MapaZdarzeńDekoderaDźwięku = AudioDecoderEventMap;
type DekoderDźwięku = AudioDecoder;
type WęzełDocelowyDźwięku = AudioDestinationNode;
type MapaZdarzeńKoderaDźwięku = AudioEncoderEventMap;
type KoderDźwięku = AudioEncoder;
type SłuchaczDźwięku = AudioListener;
type WęzełDźwięku = AudioNode;
type ParametrDźwięku = AudioParam;
type MapaParametrówDźwięku = AudioParamMap;
type ZdarzeniePrzetwarzaniaDźwięku = AudioProcessingEvent;
type MapaZdarzeńWęzłaZaplanowanegoŹródłaDźwięku = AudioScheduledSourceNodeEventMap;
type WęzełZaplanowanegoŹródłaDźwięku = AudioScheduledSourceNode;
type MiniRobotnikDźwięku = AudioWorklet;
type MapaZdarzeńWęzłaMiniRobotnikaDźwięku = AudioWorkletNodeEventMap;
type WęzełMiniRobotnikaDźwięku = AudioWorkletNode;
type OdpowiedźAsercjiUwierzytelniacza = AuthenticatorAssertionResponse;
type OdpowiedźAtestacjiUwierzytelniacza = AuthenticatorAttestationResponse;
type OdpowiedźUwierzytelniacza = AuthenticatorResponse;
type WłaściwośćPaska = BarProp;
type MapaZdarzeńBazowegoKontekstuDźwięku = BaseAudioContextEventMap;
type BazowyKontekstDźwięku = BaseAudioContext;
type ZdarzeniePrzedOpuszczeniemStrony = BeforeUnloadEvent;
type WęzełFiltruBikwadratowego = BiquadFilterNode;
type DaneBinarne = Blob;
type ZdarzenieDanychBinarnych = BlobEvent;
type TreśćHttp = Body;
type MapaZdarzeńKanałuRozgłoszeniowego = BroadcastChannelEventMap;
type KanałRozgłoszeniowy = BroadcastChannel;
type StrategiaKolejkowaniaWgDługościBajtów = ByteLengthQueuingStrategy;
type SekcjaCDATA = CDATASection;
type TreśćRaportuNaruszeniaCSP = CSPViolationReportBody;
type AnimacjaCSS = CSSAnimation;
type RegułaWarunkowaCSS = CSSConditionRule;
type RegułaKontenerowaCSS = CSSContainerRule;
type RegułaStyluLicznikaCSS = CSSCounterStyleRule;
type RegułaKrojuCzcionkiCSS = CSSFontFaceRule;
type RegułaWartościCechCzcionkiCSS = CSSFontFeatureValuesRule;
type RegułaWartościPaletyCzcionkiCSS = CSSFontPaletteValuesRule;
type RegułaGrupującaCSS = CSSGroupingRule;
type WartośćObrazuCSS = CSSImageValue;
type RegułaImportuCSS = CSSImportRule;
type RegułaKlatkiKluczowejCSS = CSSKeyframeRule;
type RegułaKlatekKluczowychCSS = CSSKeyframesRule;
type WartośćSłowaKluczowegoCSS = CSSKeywordValue;
type RegułaBlokuWarstwyCSS = CSSLayerBlockRule;
type RegułaDeklaracjiWarstwyCSS = CSSLayerStatementRule;
type MatematyczneOgraniczenieCSS = CSSMathClamp;
type MatematyczneOdwrócenieCSS = CSSMathInvert;
type MatematyczneMaksimumCSS = CSSMathMax;
type MatematyczneMinimumCSS = CSSMathMin;
type MatematycznaNegacjaCSS = CSSMathNegate;
type IloczynMatematycznyCSS = CSSMathProduct;
type SumaMatematycznaCSS = CSSMathSum;
type WartośćMatematycznaCSS = CSSMathValue;
type SkładnikMacierzyCSS = CSSMatrixComponent;
type RegułaMediówCSS = CSSMediaRule;
type RegułaPrzestrzeniNazwCSS = CSSNamespaceRule;
type ZagnieżdżoneDeklaracjeCSS = CSSNestedDeclarations;
type TablicaLiczbowaCSS = CSSNumericArray;
type WartośćLiczbowaCSS = CSSNumericValue;
type RegułaStronyCSS = CSSPageRule;
type PerspektywaCSS = CSSPerspective;
type RegułaWłaściwościCSS = CSSPropertyRule;
type ObrótCSS = CSSRotate;
type RegułaCSS = CSSRule;
type ListaRegułCSS = CSSRuleList;
type SkalowanieCSS = CSSScale;
type RegułaZasięguCSS = CSSScopeRule;
type PochylenieCSS = CSSSkew;
type PochylenieCSSwX = CSSSkewX;
type PochylenieCSSwY = CSSSkewY;
type RegułaStylówPoczątkowychCSS = CSSStartingStyleRule;
type DeklaracjaStyluCSS = CSSStyleDeclaration;
type RegułaStyluCSS = CSSStyleRule;
type ArkuszStylówCSS = CSSStyleSheet;
type WartośćStyluCSS = CSSStyleValue;
type RegułaObsługiwaniaCSS = CSSSupportsRule;
type SkładnikPrzekształceniaCSS = CSSTransformComponent;
type WartośćPrzekształceniaCSS = CSSTransformValue;
type PrzejścieCSS = CSSTransition;
type PrzesunięcieCSS = CSSTranslate;
type WartośćZJednostkąCSS = CSSUnitValue;
type NieprzetworzonaWartośćCSS = CSSUnparsedValue;
type WartośćOdwołaniaDoZmiennejCSS = CSSVariableReferenceValue;
type RegułaPrzejściaWidokuCSS = CSSViewTransitionRule;
type PamięćPodręczna = Cache;
type MagazynPamięciPodręcznych = CacheStorage;
type ŚcieżkaStrumieniaMediówZPłótna = CanvasCaptureMediaStreamTrack;
type KomponowaniePłótna = CanvasCompositing;
type RysowanieObrazuNaPłótnie = CanvasDrawImage;
type RysowanieŚcieżkiNaPłótnie = CanvasDrawPath;
type StyleWypełnieniaIObrysuPłótna = CanvasFillStrokeStyles;
type FiltryPłótna = CanvasFilters;
type GradientPłótna = CanvasGradient;
type DaneObrazuPłótna = CanvasImageData;
type WygładzanieObrazuPłótna = CanvasImageSmoothing;
type ŚcieżkaPłótna = CanvasPath;
type StyleRysowaniaŚcieżkiPłótna = CanvasPathDrawingStyles;
type WzórPłótna = CanvasPattern;
type ProstokątPłótna = CanvasRect;
type KontekstRenderowaniaPłótna2D = CanvasRenderingContext2D;
type UstawieniaPłótna = CanvasSettings;
type StyleCieniaPłótna = CanvasShadowStyles;
type StanPłótna = CanvasState;
type TekstPłótna = CanvasText;
type StyleRysowaniaTekstuPłótna = CanvasTextDrawingStyles;
type PrzekształceniePłótna = CanvasTransform;
type InterfejsUżytkownikaPłótna = CanvasUserInterface;
type PozycjaKursoraTekstowego = CaretPosition;
type WęzełScalaniaKanałów = ChannelMergerNode;
type WęzełRozdzielaniaKanałów = ChannelSplitterNode;
type DaneZnakowe = CharacterData;
type WęzełPotomny = ChildNode;
type ProstokątKlienta = ClientRect;
type Schowek = Clipboard;
type ZdarzenieSchowka = ClipboardEvent;
type ElementSchowka = ClipboardItem;
type ZdarzenieZamknięcia = CloseEvent;
type Komentarz = Comment;
type ZdarzenieKompozycji = CompositionEvent;
type StrumieńKompresji = CompressionStream;
type WęzełStałegoŹródła = ConstantSourceNode;
type ZdarzenieZmianyStanuAutomatycznejWidocznościTreści = ContentVisibilityAutoStateChangeEvent;
type WęzełSplotu = ConvolverNode;
type ZdarzenieZmianyCiasteczek = CookieChangeEvent;
type MapaZdarzeńMagazynuCiasteczek = CookieStoreEventMap;
type MagazynCiasteczek = CookieStore;
type MenedżerMagazynuCiasteczek = CookieStoreManager;
type StrategiaKolejkowaniaWgLiczby = CountQueuingStrategy;
type Poświadczenie = Credential;
type KontenerPoświadczeń = CredentialsContainer;
type Kryptografia = Crypto;
type KluczKryptograficzny = CryptoKey;
type RejestrWłasnychElementów = CustomElementRegistry;
type WłasneZdarzenie<T = any> = CustomEvent<T>;
type ZbiórWłasnychStanów = CustomStateSet;
type WyjątekDOM = DOMException;
type ImplementacjaDOM = DOMImplementation;
type MacierzDOM = DOMMatrix;
type MacierzSVG = SVGMatrix;
type MacierzCSSWebKit = WebKitCSSMatrix;
type MacierzDOMTylkoDoOdczytu = DOMMatrixReadOnly;
type ParserDOM = DOMParser;
type PunktDOM = DOMPoint;
type PunktSVG = SVGPoint;
type PunktDOMTylkoDoOdczytu = DOMPointReadOnly;
type CzworokątDOM = DOMQuad;
type ProstokątDOM = DOMRect;
type ProstokątSVG = SVGRect;
type ListaProstokątówDOM = DOMRectList;
type ProstokątDOMTylkoDoOdczytu = DOMRectReadOnly;
type ListaCiągówDOM = DOMStringList;
type MapaCiągówDOM = DOMStringMap;
type ListaŻetonówDOM = DOMTokenList;
type PrzesyłDanych = DataTransfer;
type ElementPrzesyłuDanych = DataTransferItem;
type ListaElementówPrzesyłuDanych = DataTransferItemList;
type StrumieńDekompresji = DecompressionStream;
type WęzełOpóźnienia = DelayNode;
type ZdarzenieRuchuUrządzenia = DeviceMotionEvent;
type PrzyspieszenieZdarzeniaRuchuUrządzenia = DeviceMotionEventAcceleration;
type TempoObrotuZdarzeniaRuchuUrządzenia = DeviceMotionEventRotationRate;
type ZdarzenieOrientacjiUrządzenia = DeviceOrientationEvent;
type MapaZdarzeńDokumentu = DocumentEventMap;
type Dokument = Document;
type FragmentDokumentu = DocumentFragment;
type DokumentLubKorzeńCienia = DocumentOrShadowRoot;
type OśCzasuDokumentu = DocumentTimeline;
type TypDokumentu = DocumentType;
type ZdarzeniePrzeciągania = DragEvent;
type WęzełKompresoraDynamiki = DynamicsCompressorNode;
type MapaZdarzeńElementu = ElementEventMap;
type StylCSSElementuWLinii = ElementCSSInlineStyle;
type EdytowalnaTreśćElementu = ElementContentEditable;
type WnętrzeElementu = ElementInternals;
type ZakodowanyFragmentDźwięku = EncodedAudioChunk;
type ZakodowanyFragmentWideo = EncodedVideoChunk;
type ZdarzenieBłędu = ErrorEvent;
type Zdarzenie = Event;
type LicznikiZdarzeń = EventCounts;
type SłuchaczZdarzeń = EventListener;
type ObiektSłuchaczaZdarzeń = EventListenerObject;
type MapaZdarzeńŹródłaZdarzeń = EventSourceEventMap;
type ŹródłoZdarzeń = EventSource;
type CelZdarzeń = EventTarget;
type Zewnętrzny = External;
type Plik = File;
type ListaPlików = FileList;
type MapaZdarzeńCzytnikaPlików = FileReaderEventMap;
type CzytnikPlików = FileReader;
type SystemPlików = FileSystem;
type WpisKataloguSystemuPlików = FileSystemDirectoryEntry;
type UchwytKataloguSystemuPlików = FileSystemDirectoryHandle;
type CzytnikKataloguSystemuPlików = FileSystemDirectoryReader;
type WpisSystemuPlików = FileSystemEntry;
type WpisPlikuSystemuPlików = FileSystemFileEntry;
type UchwytPlikuSystemuPlików = FileSystemFileHandle;
type UchwytSystemuPlików = FileSystemHandle;
type ZapisywalnyStrumieńPlikuSystemuPlików = FileSystemWritableFileStream;
type ZdarzenieFokusu = FocusEvent;
type KrójCzcionki = FontFace;
type MapaZdarzeńZbioruKrojówCzcionek = FontFaceSetEventMap;
type ZbiórKrojówCzcionek = FontFaceSet;
type ZdarzenieŁadowaniaZbioruKrojówCzcionek = FontFaceSetLoadEvent;
type ŹródłoKrojówCzcionek = FontFaceSource;
type DaneFormularza = FormData;
type ZdarzenieDanychFormularza = FormDataEvent;
type DyrektywaFragmentu = FragmentDirective;
type BłądGPU = GPUError;
type WęzełWzmocnienia = GainNode;
type PadDoGier = Gamepad;
type PrzyciskPada = GamepadButton;
type ZdarzeniePada = GamepadEvent;
type SiłownikHaptycznyPada = GamepadHapticActuator;
type OgólnyStrumieńPrzekształcający = GenericTransformStream;
type Geolokalizacja = Geolocation;
type WspółrzędneGeolokalizacji = GeolocationCoordinates;
type PozycjaGeolokalizacji = GeolocationPosition;
type BłądPozycjiGeolokalizacji = GeolocationPositionError;
type MapaZdarzeńGlobalnychObsługZdarzeń = GlobalEventHandlersEventMap;
type GlobalneObsługiZdarzeń = GlobalEventHandlers;
type KolekcjaWszystkichElementówHTML = HTMLAllCollection;
type ElementKotwicyHTML = HTMLAnchorElement;
type ElementObszaruHTML = HTMLAreaElement;
type ElementDźwiękuHTML = HTMLAudioElement;
type ElementZłamaniaWierszaHTML = HTMLBRElement;
type ElementBazyHTML = HTMLBaseElement;
type MapaZdarzeńElementuTreściHTML = HTMLBodyElementEventMap;
type ElementTreściHTML = HTMLBodyElement;
type ElementPrzyciskuHTML = HTMLButtonElement;
type ElementPłótnaHTML = HTMLCanvasElement;
type BazowaKolekcjaHTML = HTMLCollectionBase;
type KolekcjaHTML = HTMLCollection;
type KolekcjaElementówHTML<T extends Element> = HTMLCollectionOf<T>;
type ElementListyDefinicjiHTML = HTMLDListElement;
type ElementDanychHTML = HTMLDataElement;
type ElementListyDanychHTML = HTMLDataListElement;
type ElementSzczegółówHTML = HTMLDetailsElement;
type ElementDialoguHTML = HTMLDialogElement;
type ElementKataloguHTML = HTMLDirectoryElement;
type ElementBlokuHTML = HTMLDivElement;
type DokumentHTML = HTMLDocument;
type MapaZdarzeńElementuHTML = HTMLElementEventMap;
type ElementHTML = HTMLElement;
type ElementOsadzeniaHTML = HTMLEmbedElement;
type ElementZestawuPólHTML = HTMLFieldSetElement;
type ElementCzcionkiHTML = HTMLFontElement;
type KolekcjaKontrolekFormularzaHTML = HTMLFormControlsCollection;
type ElementFormularzaHTML = HTMLFormElement;
type ElementRamkiHTML = HTMLFrameElement;
type MapaZdarzeńElementuZestawuRamekHTML = HTMLFrameSetElementEventMap;
type ElementZestawuRamekHTML = HTMLFrameSetElement;
type ElementLiniiPoziomejHTML = HTMLHRElement;
type ElementNagłówkaDokumentuHTML = HTMLHeadElement;
type ElementNagłówkaHTML = HTMLHeadingElement;
type ElementKorzeniaHTML = HTMLHtmlElement;
type NarzędziaElementuHiperłączaHTML = HTMLHyperlinkElementUtils;
type ElementRamkiPływającejHTML = HTMLIFrameElement;
type ElementObrazuHTML = HTMLImageElement;
type ElementWejściaHTML = HTMLInputElement;
type ElementPozycjiListyHTML = HTMLLIElement;
type ElementEtykietyHTML = HTMLLabelElement;
type ElementLegendyHTML = HTMLLegendElement;
type ElementOdnośnikaHTML = HTMLLinkElement;
type ElementMapyHTML = HTMLMapElement;
type ElementPrzewijanegoTekstuHTML = HTMLMarqueeElement;
type MapaZdarzeńElementuMediówHTML = HTMLMediaElementEventMap;
type ElementMediówHTML = HTMLMediaElement;
type ElementMenuHTML = HTMLMenuElement;
type ElementMetadanychHTML = HTMLMetaElement;
type ElementMiernikaHTML = HTMLMeterElement;
type ElementModyfikacjiHTML = HTMLModElement;
type ElementListyNumerowanejHTML = HTMLOListElement;
type ElementObiektuHTML = HTMLObjectElement;
type ElementGrupyOpcjiHTML = HTMLOptGroupElement;
type ElementOpcjiHTML = HTMLOptionElement;
type KolekcjaOpcjiHTML = HTMLOptionsCollection;
type ElementHTMLLubSVG = HTMLOrSVGElement;
type ElementWyjściaHTML = HTMLOutputElement;
type ElementAkapituHTML = HTMLParagraphElement;
type ElementParametruHTML = HTMLParamElement;
type ElementIlustracjiHTML = HTMLPictureElement;
type ElementTekstuSformatowanegoHTML = HTMLPreElement;
type ElementPostępuHTML = HTMLProgressElement;
type ElementCytatuHTML = HTMLQuoteElement;
type ElementSkryptuHTML = HTMLScriptElement;
type ElementWyboruHTML = HTMLSelectElement;
type ElementSzczelinyHTML = HTMLSlotElement;
type ElementŹródłaHTML = HTMLSourceElement;
type ElementWLiniiHTML = HTMLSpanElement;
type ElementStyluHTML = HTMLStyleElement;
type ElementPodpisuTabeliHTML = HTMLTableCaptionElement;
type ElementKomórkiTabeliHTML = HTMLTableCellElement;
type ElementKolumnyTabeliHTML = HTMLTableColElement;
type ElementKomórkiDanychTabeliHTML = HTMLTableDataCellElement;
type ElementTabeliHTML = HTMLTableElement;
type ElementKomórkiNagłówkowejTabeliHTML = HTMLTableHeaderCellElement;
type ElementWierszaTabeliHTML = HTMLTableRowElement;
type ElementSekcjiTabeliHTML = HTMLTableSectionElement;
type ElementSzablonuHTML = HTMLTemplateElement;
type ElementObszaruTekstowegoHTML = HTMLTextAreaElement;
type ElementCzasuHTML = HTMLTimeElement;
type ElementTytułuHTML = HTMLTitleElement;
type ElementŚcieżkiHTML = HTMLTrackElement;
type ElementListyPunktowanejHTML = HTMLUListElement;
type ElementNieznanyHTML = HTMLUnknownElement;
type MapaZdarzeńElementuWideoHTML = HTMLVideoElementEventMap;
type ElementWideoHTML = HTMLVideoElement;
type ZdarzenieZmianyFragmentuAdresu = HashChangeEvent;
type Nagłówki = Headers;
type Wyróżnienie = Highlight;
type RejestrWyróżnień = HighlightRegistry;
type Historia = History;
type KursorIDB = IDBCursor;
type KursorZWartościąIDB = IDBCursorWithValue;
type MapaZdarzeńBazyDanychIDB = IDBDatabaseEventMap;
type BazaDanychIDB = IDBDatabase;
type FabrykaIDB = IDBFactory;
type IndeksIDB = IDBIndex;
type ZakresKluczyIDB = IDBKeyRange;
type MagazynObiektówIDB = IDBObjectStore;
type MapaZdarzeńŻądaniaOtwarciaBazyIDB = IDBOpenDBRequestEventMap;
type ŻądanieOtwarciaBazyIDB = IDBOpenDBRequest;
type MapaZdarzeńŻądaniaIDB = IDBRequestEventMap;
type ŻądanieIDB<T = any> = IDBRequest<T>;
type MapaZdarzeńTransakcjiIDB = IDBTransactionEventMap;
type TransakcjaIDB = IDBTransaction;
type ZdarzenieZmianyWersjiIDB = IDBVersionChangeEvent;
type WęzełFiltruIIR = IIRFilterNode;
type TerminBezczynności = IdleDeadline;
type BitmapaObrazu = ImageBitmap;
type KontekstRenderowaniaBitmapyObrazu = ImageBitmapRenderingContext;
type PrzechwytywanieObrazu = ImageCapture;
type DaneObrazu = ImageData;
type DekoderObrazu = ImageDecoder;
type ŚcieżkaObrazu = ImageTrack;
type ListaŚcieżekObrazu = ImageTrackList;
type InformacjeOUrządzeniuWejściowym = InputDeviceInfo;
type ZdarzenieWejścia = InputEvent;
type ObserwatorPrzecięć = IntersectionObserver;
type WpisObserwatoraPrzecięć = IntersectionObserverEntry;
type ZdarzenieKlawiatury = KeyboardEvent;
type EfektKlatekKluczowych = KeyframeEffect;
type NajwiększeWyrenderowanieTreści = LargestContentfulPaint;
type StylOdnośnika = LinkStyle;
type Lokalizacja = Location;
type Blokada = Lock;
type MenedżerBlokad = LockManager;
type MapaZdarzeńDostępuMIDI = MIDIAccessEventMap;
type DostępMIDI = MIDIAccess;
type ZdarzeniePołączeniaMIDI = MIDIConnectionEvent;
type MapaZdarzeńWejściaMIDI = MIDIInputEventMap;
type WejścieMIDI = MIDIInput;
type MapaWejśćMIDI = MIDIInputMap;
type ZdarzenieWiadomościMIDI = MIDIMessageEvent;
type WyjścieMIDI = MIDIOutput;
type MapaWyjśćMIDI = MIDIOutputMap;
type MapaZdarzeńPortuMIDI = MIDIPortEventMap;
type PortMIDI = MIDIPort;
type MapaZdarzeńElementuMathML = MathMLElementEventMap;
type ElementMathML = MathMLElement;
type MożliwościMediów = MediaCapabilities;
type InformacjeOUrządzeniuMedialnym = MediaDeviceInfo;
type MapaZdarzeńUrządzeńMedialnych = MediaDevicesEventMap;
type UrządzeniaMedialne = MediaDevices;
type WęzełŹródłaDźwiękuElementuMediów = MediaElementAudioSourceNode;
type ZdarzenieZaszyfrowanychMediów = MediaEncryptedEvent;
type BłądMediów = MediaError;
type ZdarzenieWiadomościKluczaMediów = MediaKeyMessageEvent;
type MapaZdarzeńSesjiKluczaMediów = MediaKeySessionEventMap;
type SesjaKluczaMediów = MediaKeySession;
type MapaStatusówKluczyMediów = MediaKeyStatusMap;
type DostępDoSystemuKluczyMediów = MediaKeySystemAccess;
type KluczeMediów = MediaKeys;
type ListaMediów = MediaList;
type MetadaneMediów = MediaMetadata;
type MapaZdarzeńListyZapytańOMedia = MediaQueryListEventMap;
type ListaZapytańOMedia = MediaQueryList;
type ZdarzenieListyZapytańOMedia = MediaQueryListEvent;
type MapaZdarzeńRejestratoraMediów = MediaRecorderEventMap;
type RejestratorMediów = MediaRecorder;
type SesjaMediów = MediaSession;
type MapaZdarzeńŹródłaMediów = MediaSourceEventMap;
type ŹródłoMediów = MediaSource;
type UchwytŹródłaMediów = MediaSourceHandle;
type MapaZdarzeńStrumieniaMediów = MediaStreamEventMap;
type StrumieńMediów = MediaStream;
type WęzełDocelowyDźwiękuStrumieniaMediów = MediaStreamAudioDestinationNode;
type WęzełŹródłaDźwiękuStrumieniaMediów = MediaStreamAudioSourceNode;
type MapaZdarzeńŚcieżkiStrumieniaMediów = MediaStreamTrackEventMap;
type ŚcieżkaStrumieniaMediów = MediaStreamTrack;
type ZdarzenieŚcieżkiStrumieniaMediów = MediaStreamTrackEvent;
type KanałWiadomości = MessageChannel;
type ZdarzenieWiadomości<T = any> = MessageEvent<T>;
type MapaZdarzeńCeluZdarzeniaWiadomości = MessageEventTargetEventMap;
type CelZdarzeniaWiadomości<T> = MessageEventTarget<T>;
type MapaZdarzeńPortuWiadomości = MessagePortEventMap;
type PortWiadomości = MessagePort;
type TypMime = MimeType;
type TablicaTypówMime = MimeTypeArray;
type ZdarzenieMyszy = MouseEvent;
type ObserwatorMutacji = MutationObserver;
type RekordMutacji = MutationRecord;
type MapaNazwanychWęzłów = NamedNodeMap;
type AktywacjaNawigacji = NavigationActivation;
type MapaZdarzeńWpisuHistoriiNawigacji = NavigationHistoryEntryEventMap;
type WpisHistoriiNawigacji = NavigationHistoryEntry;
type MenedżerWstępnegoŁadowaniaNawigacji = NavigationPreloadManager;
type Nawigator = Navigator;
type InformacjeOAutomatyzacjiNawigatora = NavigatorAutomationInformation;
type PlakietkaNawigatora = NavigatorBadge;
type SprzętWspółbieżnyNawigatora = NavigatorConcurrentHardware;
type NarzędziaTreściNawigatora = NavigatorContentUtils;
type CiasteczkaNawigatora = NavigatorCookies;
type IdentyfikacjaNawigatora = NavigatorID;
type JęzykNawigatora = NavigatorLanguage;
type BlokadyNawigatora = NavigatorLocks;
type LogowanieNawigatora = NavigatorLogin;
type TrybOnlineNawigatora = NavigatorOnLine;
type WtyczkiNawigatora = NavigatorPlugins;
type MagazynNawigatora = NavigatorStorage;
type Węzeł = Node;
type IteratorWęzłów = NodeIterator;
type ListaWęzłów = NodeList;
type ListaWęzłówTypu<TNode extends Node> = NodeListOf<TNode>;
type WęzełPotomnyNiebędącyTypemDokumentu = NonDocumentTypeChildNode;
type WęzełNadrzędnyNiebędącyElementem = NonElementParentNode;
type MapaZdarzeńPowiadomienia = NotificationEventMap;
type Powiadomienie = Notification;
type ZdarzenieZakończeniaDźwiękuOffline = OfflineAudioCompletionEvent;
type MapaZdarzeńKontekstuDźwiękuOffline = OfflineAudioContextEventMap;
type KontekstDźwiękuOffline = OfflineAudioContext;
type MapaZdarzeńPłótnaPozaEkranem = OffscreenCanvasEventMap;
type PłótnoPozaEkranem = OffscreenCanvas;
type KontekstRenderowaniaPłótnaPozaEkranem2D = OffscreenCanvasRenderingContext2D;
type WęzełOscylatora = OscillatorNode;
type BłądNadmiernychOgraniczeń = OverconstrainedError;
type ZdarzenieOdsłonięciaStrony = PageRevealEvent;
type ZdarzeniePodmianyStrony = PageSwapEvent;
type ZdarzeniePrzejściaStrony = PageTransitionEvent;
type WęzełPanoramowania = PannerNode;
type WęzełNadrzędny = ParentNode;
type Ścieżka2D = Path2D;
type AdresPłatności = PaymentAddress;
type ZdarzenieZmianyMetodyPłatności = PaymentMethodChangeEvent;
type MapaZdarzeńŻądaniaPłatności = PaymentRequestEventMap;
type ŻądaniePłatności = PaymentRequest;
type ZdarzenieAktualizacjiŻądaniaPłatności = PaymentRequestUpdateEvent;
type MapaZdarzeńOdpowiedziPłatności = PaymentResponseEventMap;
type OdpowiedźPłatności = PaymentResponse;
type MapaZdarzeńWydajności = PerformanceEventMap;
type Wydajność = Performance;
type WpisWydajności = PerformanceEntry;
type PomiarCzasuZdarzeniaWydajności = PerformanceEventTiming;
type ZnacznikWydajności = PerformanceMark;
type MiaraWydajności = PerformanceMeasure;
type NawigacjaWydajności = PerformanceNavigation;
type PomiarCzasuNawigacjiWydajności = PerformanceNavigationTiming;
type ObserwatorWydajności = PerformanceObserver;
type ListaWpisówObserwatoraWydajności = PerformanceObserverEntryList;
type PomiarCzasuRysowaniaWydajności = PerformancePaintTiming;
type PomiarCzasuZasobuWydajności = PerformanceResourceTiming;
type PomiarCzasuSerweraWydajności = PerformanceServerTiming;
type PomiarCzasuWydajności = PerformanceTiming;
type FalaOkresowa = PeriodicWave;
type MapaZdarzeńStatusuUprawnienia = PermissionStatusEventMap;
type StatusUprawnienia = PermissionStatus;
type Uprawnienia = Permissions;
type ZdarzenieObrazuWObrazie = PictureInPictureEvent;
type MapaZdarzeńOknaObrazuWObrazie = PictureInPictureWindowEventMap;
type OknoObrazuWObrazie = PictureInPictureWindow;
type Wtyczka = Plugin;
type TablicaWtyczek = PluginArray;
type ZdarzenieWskaźnika = PointerEvent;
type ZdarzenieZmianyStanuHistorii = PopStateEvent;
type ElementWywołującyDymek = PopoverInvokerElement;
type InstrukcjaPrzetwarzania = ProcessingInstruction;
type ZdarzeniePostępu<T extends EventTarget = EventTarget> = ProgressEvent<T>;
type ZdarzenieOdrzuceniaObietnicy = PromiseRejectionEvent;
type PoświadczenieKluczaPublicznego = PublicKeyCredential;
type MenedżerPowiadomieńPush = PushManager;
type SubskrypcjaPush = PushSubscription;
type OpcjeSubskrypcjiPush = PushSubscriptionOptions;
type CertyfikatRTC = RTCCertificate;
type MapaZdarzeńNadawcyDTMFRTC = RTCDTMFSenderEventMap;
type NadawcaDTMFRTC = RTCDTMFSender;
type ZdarzenieZmianyTonuDTMFRTC = RTCDTMFToneChangeEvent;
type MapaZdarzeńKanałuDanychRTC = RTCDataChannelEventMap;
type KanałDanychRTC = RTCDataChannel;
type ZdarzenieKanałuDanychRTC = RTCDataChannelEvent;
type MapaZdarzeńTransportuDtlsRTC = RTCDtlsTransportEventMap;
type TransportDtlsRTC = RTCDtlsTransport;
type ZakodowanaRamkaDźwiękuRTC = RTCEncodedAudioFrame;
type ZakodowanaRamkaWideoRTC = RTCEncodedVideoFrame;
type BłądRTC = RTCError;
type ZdarzenieBłęduRTC = RTCErrorEvent;
type KandydatIceRTC = RTCIceCandidate;
type ParaKandydatówIceRTC = RTCIceCandidatePair;
type MapaZdarzeńTransportuIceRTC = RTCIceTransportEventMap;
type TransportIceRTC = RTCIceTransport;
type MapaZdarzeńPołączeniaRównorzędnegoRTC = RTCPeerConnectionEventMap;
type PołączenieRównorzędneRTC = RTCPeerConnection;
type ZdarzenieBłęduIcePołączeniaRównorzędnegoRTC = RTCPeerConnectionIceErrorEvent;
type ZdarzenieIcePołączeniaRównorzędnegoRTC = RTCPeerConnectionIceEvent;
type OdbiornikRtpRTC = RTCRtpReceiver;
type SkryptowePrzekształcenieRtpRTC = RTCRtpScriptTransform;
type NadawcaRtpRTC = RTCRtpSender;
type NadajnikOdbiornikRtpRTC = RTCRtpTransceiver;
type MapaZdarzeńTransportuSctpRTC = RTCSctpTransportEventMap;
type TransportSctpRTC = RTCSctpTransport;
type OpisSesjiRTC = RTCSessionDescription;
type RaportStatystykRTC = RTCStatsReport;
type ZdarzenieŚcieżkiRTC = RTCTrackEvent;
type ListaWęzłówRadiowych = RadioNodeList;
type Zakres = Range;
type KontrolerCzytelnegoStrumieniaBajtów = ReadableByteStreamController;
type CzytelnyStrumień<R = any> = ReadableStream<R>;
type CzytnikBYOBCzytelnegoStrumienia = ReadableStreamBYOBReader;
type ŻądanieBYOBCzytelnegoStrumienia = ReadableStreamBYOBRequest;
type DomyślnyKontrolerCzytelnegoStrumienia<R = any> = ReadableStreamDefaultController<R>;
type DomyślnyCzytnikCzytelnegoStrumienia<R = any> = ReadableStreamDefaultReader<R>;
type OgólnyCzytnikCzytelnegoStrumienia = ReadableStreamGenericReader;
type MapaZdarzeńOdtwarzaniaZdalnego = RemotePlaybackEventMap;
type OdtwarzanieZdalne = RemotePlayback;
type Raport = Report;
type TreśćRaportu = ReportBody;
type ObserwatorRaportowania = ReportingObserver;
type ŻądanieHttp = Request;
type ObserwatorRozmiaru = ResizeObserver;
type WpisObserwatoraRozmiaru = ResizeObserverEntry;
type RozmiarObserwatoraRozmiaru = ResizeObserverSize;
type OdpowiedźHttp = Response;
type ElementKotwicySVG = SVGAElement;
type KątSVG = SVGAngle;
type ElementAnimowaniaSVG = SVGAnimateElement;
type ElementAnimowaniaRuchuSVG = SVGAnimateMotionElement;
type ElementAnimowaniaPrzekształceniaSVG = SVGAnimateTransformElement;
type AnimowanyKątSVG = SVGAnimatedAngle;
type AnimowanaWartośćLogicznaSVG = SVGAnimatedBoolean;
type AnimowaneWyliczenieSVG = SVGAnimatedEnumeration;
type AnimowanaLiczbaCałkowitaSVG = SVGAnimatedInteger;
type AnimowanaDługośćSVG = SVGAnimatedLength;
type AnimowanaListaDługościSVG = SVGAnimatedLengthList;
type AnimowanaLiczbaSVG = SVGAnimatedNumber;
type AnimowanaListaLiczbSVG = SVGAnimatedNumberList;
type AnimowanePunktySVG = SVGAnimatedPoints;
type AnimowaneZachowanieProporcjiSVG = SVGAnimatedPreserveAspectRatio;
type AnimowanyProstokątSVG = SVGAnimatedRect;
type AnimowanyCiągSVG = SVGAnimatedString;
type AnimowanaListaPrzekształceńSVG = SVGAnimatedTransformList;
type ElementAnimacjiSVG = SVGAnimationElement;
type ElementKołaSVG = SVGCircleElement;
type ElementŚcieżkiPrzycinaniaSVG = SVGClipPathElement;
type ElementFunkcjiPrzenoszeniaSkładowychSVG = SVGComponentTransferFunctionElement;
type ElementDefinicjiSVG = SVGDefsElement;
type ElementOpisuSVG = SVGDescElement;
type MapaZdarzeńElementuSVG = SVGElementEventMap;
type ElementSVG = SVGElement;
type ElementElipsySVG = SVGEllipseElement;
type ElementMieszaniaFiltruSVG = SVGFEBlendElement;
type ElementMacierzyKolorówFiltruSVG = SVGFEColorMatrixElement;
type ElementPrzenoszeniaSkładowychFiltruSVG = SVGFEComponentTransferElement;
type ElementKompozycjiFiltruSVG = SVGFECompositeElement;
type ElementMacierzySplotuFiltruSVG = SVGFEConvolveMatrixElement;
type ElementOświetleniaRozproszonegoFiltruSVG = SVGFEDiffuseLightingElement;
type ElementMapyPrzemieszczeńFiltruSVG = SVGFEDisplacementMapElement;
type ElementOdległegoŚwiatłaFiltruSVG = SVGFEDistantLightElement;
type ElementRzucanegoCieniaFiltruSVG = SVGFEDropShadowElement;
type ElementZalaniaFiltruSVG = SVGFEFloodElement;
type ElementFunkcjiAFiltruSVG = SVGFEFuncAElement;
type ElementFunkcjiBFiltruSVG = SVGFEFuncBElement;
type ElementFunkcjiGFiltruSVG = SVGFEFuncGElement;
type ElementFunkcjiRFiltruSVG = SVGFEFuncRElement;
type ElementRozmyciaGaussaFiltruSVG = SVGFEGaussianBlurElement;
type ElementObrazuFiltruSVG = SVGFEImageElement;
type ElementScalaniaFiltruSVG = SVGFEMergeElement;
type ElementWęzłaScalaniaFiltruSVG = SVGFEMergeNodeElement;
type ElementMorfologiiFiltruSVG = SVGFEMorphologyElement;
type ElementPrzesunięciaFiltruSVG = SVGFEOffsetElement;
type ElementŚwiatłaPunktowegoFiltruSVG = SVGFEPointLightElement;
type ElementOświetleniaZwierciadlanegoFiltruSVG = SVGFESpecularLightingElement;
type ElementReflektoraFiltruSVG = SVGFESpotLightElement;
type ElementKafelkowaniaFiltruSVG = SVGFETileElement;
type ElementTurbulencjiFiltruSVG = SVGFETurbulenceElement;
type ElementFiltruSVG = SVGFilterElement;
type StandardoweAtrybutyProstegoFiltruSVG = SVGFilterPrimitiveStandardAttributes;
type DopasowanieDoPolaWidokuSVG = SVGFitToViewBox;
type ElementObcegoObiektuSVG = SVGForeignObjectElement;
type ElementGrupySVG = SVGGElement;
type ElementGeometriiSVG = SVGGeometryElement;
type ElementGradientuSVG = SVGGradientElement;
type ElementGraficznySVG = SVGGraphicsElement;
type ElementObrazuSVG = SVGImageElement;
type DługośćSVG = SVGLength;
type ListaDługościSVG = SVGLengthList;
type ElementLiniiSVG = SVGLineElement;
type ElementGradientuLiniowegoSVG = SVGLinearGradientElement;
type ElementŚcieżkiRuchuSVG = SVGMPathElement;
type ElementZnacznikaSVG = SVGMarkerElement;
type ElementMaskiSVG = SVGMaskElement;
type ElementMetadanychSVG = SVGMetadataElement;
type LiczbaSVG = SVGNumber;
type ListaLiczbSVG = SVGNumberList;
type ElementŚcieżkiSVG = SVGPathElement;
type ElementWzoruSVG = SVGPatternElement;
type ListaPunktówSVG = SVGPointList;
type ElementWielokątaSVG = SVGPolygonElement;
type ElementŁamanejSVG = SVGPolylineElement;
type ZachowanieProporcjiSVG = SVGPreserveAspectRatio;
type ElementGradientuPromienistegoSVG = SVGRadialGradientElement;
type ElementProstokątaSVG = SVGRectElement;
type MapaZdarzeńElementuGłównegoSVG = SVGSVGElementEventMap;
type ElementGłównySVG = SVGSVGElement;
type ElementSkryptuSVG = SVGScriptElement;
type ElementUstawianiaSVG = SVGSetElement;
type ElementPunktuGradientuSVG = SVGStopElement;
type ListaCiągówSVG = SVGStringList;
type ElementStyluSVG = SVGStyleElement;
type ElementPrzełącznikaSVG = SVGSwitchElement;
type ElementSymboluSVG = SVGSymbolElement;
type ElementFragmentuTekstuSVG = SVGTSpanElement;
type TestySVG = SVGTests;
type ElementTreściTekstowejSVG = SVGTextContentElement;
type ElementTekstuSVG = SVGTextElement;
type ElementTekstuNaŚcieżceSVG = SVGTextPathElement;
type ElementPozycjonowaniaTekstuSVG = SVGTextPositioningElement;
type ElementTytułuSVG = SVGTitleElement;
type PrzekształcenieSVG = SVGTransform;
type ListaPrzekształceńSVG = SVGTransformList;
type OdwołanieURISVG = SVGURIReference;
type TypyJednostekSVG = SVGUnitTypes;
type ElementUżyciaSVG = SVGUseElement;
type ElementWidokuSVG = SVGViewElement;
type Ekran = Screen;
type MapaZdarzeńOrientacjiEkranu = ScreenOrientationEventMap;
type OrientacjaEkranu = ScreenOrientation;
type MapaZdarzeńWęzłaProcesoraSkryptowego = ScriptProcessorNodeEventMap;
type WęzełProcesoraSkryptowego = ScriptProcessorNode;
type ZdarzenieNaruszeniaPolitykiBezpieczeństwa = SecurityPolicyViolationEvent;
type Zaznaczenie = Selection;
type MapaZdarzeńRobotnikaUsługowego = ServiceWorkerEventMap;
type RobotnikUsługowy = ServiceWorker;
type MapaZdarzeńKonteneraRobotnikówUsługowych = ServiceWorkerContainerEventMap;
type KontenerRobotnikówUsługowych = ServiceWorkerContainer;
type MapaZdarzeńRejestracjiRobotnikaUsługowego = ServiceWorkerRegistrationEventMap;
type RejestracjaRobotnikaUsługowego = ServiceWorkerRegistration;
type MapaZdarzeńKorzeniaCienia = ShadowRootEventMap;
type KorzeńCienia = ShadowRoot;
type WspółdzielonyRobotnik = SharedWorker;
type PrzypisywalnyDoSzczeliny = Slottable;
type MapaZdarzeńBuforaŹródłowego = SourceBufferEventMap;
type BuforŹródłowy = SourceBuffer;
type MapaZdarzeńListyBuforówŹródłowych = SourceBufferListEventMap;
type ListaBuforówŹródłowych = SourceBufferList;
type AlternatywaRozpoznawaniaMowy = SpeechRecognitionAlternative;
type WynikRozpoznawaniaMowy = SpeechRecognitionResult;
type ListaWynikówRozpoznawaniaMowy = SpeechRecognitionResultList;
type MapaZdarzeńSyntezyMowy = SpeechSynthesisEventMap;
type SyntezaMowy = SpeechSynthesis;
type ZdarzenieBłęduSyntezyMowy = SpeechSynthesisErrorEvent;
type ZdarzenieSyntezyMowy = SpeechSynthesisEvent;
type MapaZdarzeńWypowiedziSyntezyMowy = SpeechSynthesisUtteranceEventMap;
type WypowiedźSyntezyMowy = SpeechSynthesisUtterance;
type GłosSyntezyMowy = SpeechSynthesisVoice;
type ZakresStatyczny = StaticRange;
type WęzełPanoramowaniaStereo = StereoPannerNode;
type Magazyn = Storage;
type ZdarzenieMagazynu = StorageEvent;
type MenedżerMagazynu = StorageManager;
type MediaStylów = StyleMedia;
type MapaWłaściwościStylu = StylePropertyMap;
type MapaWłaściwościStyluTylkoDoOdczytu = StylePropertyMapReadOnly;
type ArkuszStylów = StyleSheet;
type ListaArkuszyStylów = StyleSheetList;
type ZdarzenieWysłania = SubmitEvent;
type NiskopoziomowaKryptografia = SubtleCrypto;
type WęzełTekstowy = Text;
type DekoderTekstu = TextDecoder;
type WspólnyDekoderTekstu = TextDecoderCommon;
type StrumieńDekoderaTekstu = TextDecoderStream;
type KoderTekstu = TextEncoder;
type WspólnyKoderTekstu = TextEncoderCommon;
type StrumieńKoderaTekstu = TextEncoderStream;
type ZdarzenieTekstowe = TextEvent;
type MetrykiTekstu = TextMetrics;
type MapaZdarzeńŚcieżkiNapisów = TextTrackEventMap;
type ŚcieżkaNapisów = TextTrack;
type MapaZdarzeńNapisuŚcieżkiNapisów = TextTrackCueEventMap;
type NapisŚcieżkiNapisów = TextTrackCue;
type ListaNapisówŚcieżkiNapisów = TextTrackCueList;
type MapaZdarzeńListyŚcieżekNapisów = TextTrackListEventMap;
type ListaŚcieżekNapisów = TextTrackList;
type ZakresyCzasu = TimeRanges;
type ZdarzeniePrzełączenia = ToggleEvent;
type Dotyk = Touch;
type ZdarzenieDotyku = TouchEvent;
type ListaDotyków = TouchList;
type ZdarzenieŚcieżki = TrackEvent;
type StrumieńPrzekształcający<I = any, O = any> = TransformStream<I, O>;
type DomyślnyKontrolerStrumieniaPrzekształcającego<O = any> = TransformStreamDefaultController<O>;
type ZdarzeniePrzejścia = TransitionEvent;
type WędrowiecDrzewa = TreeWalker;
type ZdarzenieUI = UIEvent;
type adresUrlWebKit = webkitURL;
type AktywacjaUżytkownika = UserActivation;
type NapisVTT = VTTCue;
type RegionVTT = VTTRegion;
type StanPoprawności = ValidityState;
type PrzestrzeńBarwWideo = VideoColorSpace;
type MapaZdarzeńDekoderaWideo = VideoDecoderEventMap;
type DekoderWideo = VideoDecoder;
type MapaZdarzeńKoderaWideo = VideoEncoderEventMap;
type KoderWideo = VideoEncoder;
type KlatkaWideo = VideoFrame;
type JakośćOdtwarzaniaWideo = VideoPlaybackQuality;
type PrzejścieWidoku = ViewTransition;
type ZbiórTypówPrzejściaWidoku = ViewTransitionTypeSet;
type MapaZdarzeńWidocznegoObszaru = VisualViewportEventMap;
type WidocznyObszar = VisualViewport;
type BlokadaWygaszania = WakeLock;
type MapaZdarzeńStrażnikaBlokadyWygaszania = WakeLockSentinelEventMap;
type StrażnikBlokadyWygaszania = WakeLockSentinel;
type WęzełKształtowaniaFali = WaveShaperNode;
type KontekstRenderowaniaWebGL2 = WebGL2RenderingContext;
type BazowyKontekstRenderowaniaWebGL2 = WebGL2RenderingContextBase;
type PrzeciążeniaKontekstuRenderowaniaWebGL2 = WebGL2RenderingContextOverloads;
type InformacjeOAktywnejZmiennejWebGL = WebGLActiveInfo;
type BuforWebGL = WebGLBuffer;
type ZdarzenieKontekstuWebGL = WebGLContextEvent;
type BuforRamkiWebGL = WebGLFramebuffer;
type ProgramWebGL = WebGLProgram;
type ZapytanieWebGL = WebGLQuery;
type BuforRenderowaniaWebGL = WebGLRenderbuffer;
type KontekstRenderowaniaWebGL = WebGLRenderingContext;
type BazowyKontekstRenderowaniaWebGL = WebGLRenderingContextBase;
type PrzeciążeniaKontekstuRenderowaniaWebGL = WebGLRenderingContextOverloads;
type PróbnikWebGL = WebGLSampler;
type ShaderWebGL = WebGLShader;
type FormatPrecyzjiShaderaWebGL = WebGLShaderPrecisionFormat;
type SynchronizacjaWebGL = WebGLSync;
type TeksturaWebGL = WebGLTexture;
type SprzężeniePrzekształceniaWebGL = WebGLTransformFeedback;
type PołożenieZmiennejJednorodnejWebGL = WebGLUniformLocation;
type ObiektTablicyWierzchołkówWebGL = WebGLVertexArrayObject;
type ObiektTablicyWierzchołkówWebGLOES = WebGLVertexArrayObjectOES;
type MapaZdarzeńGniazdaSieciowego = WebSocketEventMap;
type GniazdoSieciowe = WebSocket;
type TransportSieciowy = WebTransport;
type DwukierunkowyStrumieńTransportuSieciowego = WebTransportBidirectionalStream;
type DupleksowyStrumieńDatagramówTransportuSieciowego = WebTransportDatagramDuplexStream;
type BłądTransportuSieciowego = WebTransportError;
type ZdarzenieKółka = WheelEvent;
type MapaZdarzeńOkna = WindowEventMap;
type Okno = Window;
type MapaZdarzeńObsługZdarzeńOkna = WindowEventHandlersEventMap;
type ObsługiZdarzeńOkna = WindowEventHandlers;
type PamięćLokalnaOkna = WindowLocalStorage;
type GlobalnyZakresOknaLubRobotnika = WindowOrWorkerGlobalScope;
type PamięćSesjiOkna = WindowSessionStorage;
type MapaZdarzeńRobotnika = WorkerEventMap;
type Robotnik = Worker;
type MiniRobotnik = Worklet;
type ZapisywalnyStrumień<W = any> = WritableStream<W>;
type DomyślnyKontrolerZapisywalnegoStrumienia = WritableStreamDefaultController;
type DomyślnyPisarzZapisywalnegoStrumienia<W = any> = WritableStreamDefaultWriter<W>;
type DokumentXML = XMLDocument;
type MapaZdarzeńŻądaniaXMLHttp = XMLHttpRequestEventMap;
type ŻądanieXMLHttp = XMLHttpRequest;
type MapaZdarzeńCeluZdarzeńŻądaniaXMLHttp = XMLHttpRequestEventTargetEventMap;
type CelZdarzeńŻądaniaXMLHttp = XMLHttpRequestEventTarget;
type WysyłanieŻądaniaXMLHttp = XMLHttpRequestUpload;
type SerializatorXML = XMLSerializer;
type EwaluatorXPath = XPathEvaluator;
type BazowyEwaluatorXPath = XPathEvaluatorBase;
type WyrażenieXPath = XPathExpression;
type WynikXPath = XPathResult;
type ProcesorXSLT = XSLTProcessor;
type BłądKompilacji = WebAssembly.CompileError;
type GlobalnaWebAssembly<T extends WebAssembly.ValueType = WebAssembly.ValueType> = WebAssembly.Global<T>;
type Instancja = WebAssembly.Instance;
type BłądKonsolidacji = WebAssembly.LinkError;
type PamięćWebAssembly = WebAssembly.Memory;
type Moduł = WebAssembly.Module;
type BłądWykonania = WebAssembly.RuntimeError;
type TabelaWebAssembly = WebAssembly.Table;
type DeskryptorGlobalnej<T extends WebAssembly.ValueType = WebAssembly.ValueType> = WebAssembly.GlobalDescriptor<T>;
type DeskryptorPamięci = WebAssembly.MemoryDescriptor;
type DeskryptorEksportuModułu = WebAssembly.ModuleExportDescriptor;
type DeskryptorImportuModułu = WebAssembly.ModuleImportDescriptor;
type DeskryptorTabeli = WebAssembly.TableDescriptor;
type MapaTypówWartości = WebAssembly.ValueTypeMap;
type ZinstancjonowaneŹródłoWebAssembly = WebAssembly.WebAssemblyInstantiatedSource;
type RodzajImportuLubEksportu = WebAssembly.ImportExportKind;
type RodzajTabeli = WebAssembly.TableKind;
type WartośćEksportu = WebAssembly.ExportValue;
type EksportyModułu = WebAssembly.Exports;
type WartośćImportu = WebAssembly.ImportValue;
type Importy = WebAssembly.Imports;
type ImportyModułu = WebAssembly.ModuleImports;
type TypWartości = WebAssembly.ValueType;
type Konsola = Console;
type ZwrotnaWyjściaDanychDźwiękowych = AudioDataOutputCallback;
type ZwrotnaDanychBinarnych = BlobCallback;
type KonstruktorWłasnegoElementu = CustomElementConstructor;
type ZwrotnaBłęduDekodowania = DecodeErrorCallback;
type ZwrotnaPowodzeniaDekodowania = DecodeSuccessCallback;
type ZwrotnaWyjściaZakodowanegoFragmentuDźwięku = EncodedAudioChunkOutputCallback;
type ZwrotnaWyjściaZakodowanegoFragmentuWideo = EncodedVideoChunkOutputCallback;
type ZwrotnaBłędu = ErrorCallback;
type ZwrotnaPliku = FileCallback;
type ZwrotnaWpisówSystemuPlików = FileSystemEntriesCallback;
type ZwrotnaWpisuSystemuPlików = FileSystemEntryCallback;
type ZwrotnaŻądaniaKlatki = FrameRequestCallback;
type ZwrotnaCiąguFunkcji = FunctionStringCallback;
type ZwrotnaŻądaniaBezczynności = IdleRequestCallback;
type ZwrotnaObserwatoraPrzecięć = IntersectionObserverCallback;
type ZwrotnaPrzyznaniaBlokady<T> = LockGrantedCallback<T>;
type ObsługaAkcjiSesjiMediów = MediaSessionActionHandler;
type ZwrotnaMutacji = MutationCallback;
type ZwrotnaUprawnieniaDoPowiadomień = NotificationPermissionCallback;
type NiepustaObsługaZdarzeniaPrzedOpuszczeniem = OnBeforeUnloadEventHandlerNonNull;
type NiepustaObsługaZdarzeniaBłędu = OnErrorEventHandlerNonNull;
type ZwrotnaObserwatoraWydajności = PerformanceObserverCallback;
type ZwrotnaPozycji = PositionCallback;
type ZwrotnaBłęduPozycji = PositionErrorCallback;
type RozmiarStrategiiKolejkowania<T = any> = QueuingStrategySize<T>;
type ZwrotnaBłęduPołączeniaRównorzędnegoRTC = RTCPeerConnectionErrorCallback;
type ZwrotnaOpisuSesjiRTC = RTCSessionDescriptionCallback;
type ZwrotnaDostępnościOdtwarzaniaZdalnego = RemotePlaybackAvailabilityCallback;
type ZwrotnaObserwatoraRaportowania = ReportingObserverCallback;
type ZwrotnaObserwatoraRozmiaru = ResizeObserverCallback;
type ZwrotnaOpróżnianiaPrzekształcacza<O> = TransformerFlushCallback<O>;
type ZwrotnaStartuPrzekształcacza<O> = TransformerStartCallback<O>;
type ZwrotnaPrzekształceniaPrzekształcacza<I, O> = TransformerTransformCallback<I, O>;
type ZwrotnaPrzerwaniaBazowegoUjścia = UnderlyingSinkAbortCallback;
type ZwrotnaZamknięciaBazowegoUjścia = UnderlyingSinkCloseCallback;
type ZwrotnaStartuBazowegoUjścia = UnderlyingSinkStartCallback;
type ZwrotnaZapisuBazowegoUjścia<W> = UnderlyingSinkWriteCallback<W>;
type ZwrotnaAnulowaniaBazowegoŹródła = UnderlyingSourceCancelCallback;
type ZwrotnaPobieraniaBazowegoŹródła<R> = UnderlyingSourcePullCallback<R>;
type ZwrotnaStartuBazowegoŹródła<R> = UnderlyingSourceStartCallback<R>;
type ZwrotnaWyjściaKlatkiWideo = VideoFrameOutputCallback;
type ZwrotnaŻądaniaKlatkiWideo = VideoFrameRequestCallback;
type ZwrotnaAktualizacjiPrzejściaWidoku = ViewTransitionUpdateCallback;
type FunkcjaBezWyniku = VoidFunction;
type ZwrotnaBłęduWebCodecs = WebCodecsErrorCallback;
type MapaNazwZnacznikówElementówHTML = HTMLElementTagNameMap;
type MapaPrzestarzałychNazwZnacznikówElementówHTML = HTMLElementDeprecatedTagNameMap;
type MapaNazwZnacznikówElementówSVG = SVGElementTagNameMap;
type MapaNazwZnacznikówElementówMathML = MathMLElementTagNameMap;
type MapaNazwZnacznikówElementów = ElementTagNameMap;
type IdentyfikatorAlgorytmu = AlgorithmIdentifier;
type DopuszczalneŹródłoBuforaWspółdzielonego = AllowSharedBufferSource;
type Autouzupełnianie = AutoFill;
type PoleAutouzupełniania = AutoFillField;
type SekcjaAutouzupełniania = AutoFillSection;
type CiągBase64URL = Base64URLString;
type DużaLiczbaCałkowita = BigInteger;
type CzęśćDanychBinarnych = BlobPart;
type UstawieniaTreściHttp = BodyInit;
type ŹródłoBufora = BufferSource;
type IdentyfikatorAlgorytmuCOSE = COSEAlgorithmIdentifier;
type JakSłowoKluczoweCSS = CSSKeywordish;
type JakLiczbaCSS = CSSNumberish;
type WartośćPerspektywyCSS = CSSPerspectiveValue;
type NieprzetworzonySegmentCSS = CSSUnparsedSegment;
type ŹródłoObrazuPłótna = CanvasImageSource;
type DaneElementuSchowka = ClipboardItemData;
type ElementySchowka = ClipboardItems;
type OgraniczenieLogiczne = ConstrainBoolean;
type OgraniczenieCiąguDOM = ConstrainDOMString;
type OgraniczenieZmiennoprzecinkowe = ConstrainDouble;
type OgraniczenieCałkowiteBezZnaku = ConstrainULong;
type ListaCiasteczek = CookieList;
type ZnacznikCzasuWysokiejRozdzielczościDOM = DOMHighResTimeStamp;
type ZnacznikCzasuEpoki = EpochTimeStamp;
type SłuchaczZdarzeńLubObiektSłuchacza = EventListenerOrEventListenerObject;
type TypZapisywanegoFragmentuSystemuPlików = FileSystemWriteChunkType;
type ListaFloat32 = Float32List;
type WartośćWpisuDanychFormularza = FormDataEntryValue;
type PoleBitoweGL = GLbitfield;
type WartośćLogicznaGL = GLboolean;
type OgraniczonaLiczbaZmiennoprzecinkowaGL = GLclampf;
type WyliczenieGL = GLenum;
type LiczbaZmiennoprzecinkowaGL = GLfloat;
type LiczbaCałkowitaGL = GLint;
type LiczbaCałkowita64GL = GLint64;
type WskaźnikCałkowityGL = GLintptr;
type RozmiarGL = GLsizei;
type WskaźnikRozmiaruGL = GLsizeiptr;
type LiczbaCałkowitaBezZnakuGL = GLuint;
type LiczbaCałkowitaBezZnaku64GL = GLuint64;
type ElementObrazuHTMLLubSVG = HTMLOrSVGImageElement;
type ElementSkryptuHTMLLubSVG = HTMLOrSVGScriptElement;
type IdentyfikatorAlgorytmuSkrótu = HashAlgorithmIdentifier;
type UstawieniaNagłówków = HeadersInit;
type PoprawnyKluczIDB = IDBValidKey;
type ŹródłoBitmapyObrazu = ImageBitmapSource;
type ŹródłoBuforaObrazu = ImageBufferSource;
type TablicaDanychObrazu = ImageDataArray;
type ListaInt32 = Int32List;
type UstawienieLiniiIPozycji = LineAndPositionSetting;
type DostawcaMediów = MediaProvider;
type ŹródłoZdarzeniaWiadomości = MessageEventSource;
type TypRekorduMutacji = MutationRecordType;
type NazwanaKrzywa = NamedCurve;
type KontekstRenderowaniaPozaEkranem = OffscreenRenderingContext;
type ObsługaZdarzeniaPrzedOpuszczeniem = OnBeforeUnloadEventHandler;
type ObsługaZdarzeniaBłędu = OnErrorEventHandler;
type OpcjonalnyŻetonPrzyrostkowy<T extends string> = OptionalPostfixToken<T>;
type OpcjonalnyŻetonPrzedrostkowy<T extends string> = OptionalPrefixToken<T>;
type ListaWpisówWydajności = PerformanceEntryList;
type MożliwościKlientaPoświadczeniaKluczaPublicznego = PublicKeyCredentialClientCapabilities;
type PoświadczenieKluczaPublicznegoJSON = PublicKeyCredentialJSON;
type PrzekształcenieRtpRTC = RTCRtpTransform;
type KontrolerCzytelnegoStrumienia<T> = ReadableStreamController<T>;
type WynikOdczytuCzytelnegoStrumienia<T> = ReadableStreamReadResult<T>;
type CzytnikCzytelnegoStrumienia<T> = ReadableStreamReader<T>;
type KontekstRenderowania = RenderingContext;
type ListaRaportów = ReportList;
type InformacjeOŻądaniu = RequestInfo;
type ŹródłoObrazuTekstury = TexImageSource;
type ObsługaCzasomierza = TimerHandler;
type Przekazywalny = Transferable;
type ListaUint32 = Uint32List;
type WzorzecWibracji = VibratePattern;
type PełnomocnikOkna = WindowProxy;
type UstawieniaTreściŻądaniaXMLHttp = XMLHttpRequestBodyInit;
type UstawienieWyrównania = AlignSetting;
type OpcjaKanałuAlfa = AlphaOption;
type StanOdtwarzaniaAnimacji = AnimationPlayState;
type StanZastąpieniaAnimacji = AnimationReplaceState;
type TrybDopisywania = AppendMode;
type PreferencjaPrzekazywaniaAtestacji = AttestationConveyancePreference;
type KategoriaOpóźnieniaKontekstuDźwięku = AudioContextLatencyCategory;
type StanKontekstuDźwięku = AudioContextState;
type FormatPróbkiDźwięku = AudioSampleFormat;
type PrzyłączenieUwierzytelniacza = AuthenticatorAttachment;
type TransportUwierzytelniacza = AuthenticatorTransport;
type RodzajAdresuAutouzupełniania = AutoFillAddressKind;
type PodstawaAutouzupełniania = AutoFillBase;
type PoleKontaktoweAutouzupełniania = AutoFillContactField;
type RodzajKontaktuAutouzupełniania = AutoFillContactKind;
type PolePoświadczeniaAutouzupełniania = AutoFillCredentialField;
type ZwykłePoleAutouzupełniania = AutoFillNormalField;
type SłowoKluczoweAuto = AutoKeyword;
type CzęstotliwośćAutomatyzacji = AutomationRate;
type FormatStrumieniaBitówAvc = AvcBitstreamFormat;
type TypBinarny = BinaryType;
type TypFiltruBikwadratowego = BiquadFilterType;
type TrybPrzepływności = BitrateMode;
type OperatorMatematycznyCSS = CSSMathOperator;
type BazowyTypLiczbowyCSS = CSSNumericBaseType;
type WynikMożliwościOdtworzeniaTypu = CanPlayTypeResult;
type KierunekPłótna = CanvasDirection;
type RegułaWypełnianiaPłótna = CanvasFillRule;
type KerningCzcionkiPłótna = CanvasFontKerning;
type RozciągnięcieCzcionkiPłótna = CanvasFontStretch;
type KapitalikiCzcionkiPłótna = CanvasFontVariantCaps;
type ZakończenieLiniiPłótna = CanvasLineCap;
type ŁączenieLiniiPłótna = CanvasLineJoin;
type WyrównanieTekstuPłótna = CanvasTextAlign;
type LiniaBazowaTekstuPłótna = CanvasTextBaseline;
type RenderowanieTekstuPłótna = CanvasTextRendering;
type TrybLiczbyKanałów = ChannelCountMode;
type InterpretacjaKanałów = ChannelInterpretation;
type TypyKlientów = ClientTypes;
type StanKodeka = CodecState;
type GamaBarw = ColorGamut;
type KonwersjaPrzestrzeniBarw = ColorSpaceConversion;
type OperacjaKompozycji = CompositeOperation;
type OperacjaKompozycjiLubAuto = CompositeOperationOrAuto;
type FormatKompresji = CompressionFormat;
type CiasteczkoSameSite = CookieSameSite;
type WymógMediacjiPoświadczeń = CredentialMediationRequirement;
type TypObsługiwanyPrzezParserDOM = DOMParserSupportedType;
type UstawienieKierunku = DirectionSetting;
type TypPrzechwytywanejPowierzchniEkranu = DisplayCaptureSurfaceType;
type TypModeluOdległości = DistanceModelType;
type StanGotowościDokumentu = DocumentReadyState;
type StanWidocznościDokumentu = DocumentVisibilityState;
type TypZakodowanegoFragmentuDźwięku = EncodedAudioChunkType;
type TypZakodowanegoFragmentuWideo = EncodedVideoChunkType;
type BłądKońcaStrumienia = EndOfStreamError;
type TypZakończeniaLinii = EndingType;
type RodzajUchwytuSystemuPlików = FileSystemHandleKind;
type TrybDoświetlenia = FillLightMode;
type TrybWypełnienia = FillMode;
type WyświetlanieCzcionki = FontDisplay;
type StatusŁadowaniaKrojuCzcionki = FontFaceLoadStatus;
type StatusŁadowaniaZbioruKrojówCzcionek = FontFaceSetLoadStatus;
type InterfejsNawigacjiPełnoekranowej = FullscreenNavigationUI;
type TypEfektuHaptycznegoPada = GamepadHapticEffectType;
type WynikHaptykiPada = GamepadHapticsResult;
type TypMapowaniaPada = GamepadMappingType;
type GlobalnaOperacjaKompozycji = GlobalCompositeOperation;
type AkceleracjaSprzętowa = HardwareAcceleration;
type TypMetadanychHdr = HdrMetadataType;
type TypWyróżnienia = HighlightType;
type KierunekKursoraIDB = IDBCursorDirection;
type StanGotowościŻądaniaIDB = IDBRequestReadyState;
type TrwałośćTransakcjiIDB = IDBTransactionDurability;
type TrybTransakcjiIDB = IDBTransactionMode;
type OrientacjaObrazu = ImageOrientation;
type JakośćWygładzaniaObrazu = ImageSmoothingQuality;
type PozycjaWstawiania = InsertPosition;
type OperacjaKompozycjiIteracji = IterationCompositeOperation;
type FormatKlucza = KeyFormat;
type TypKlucza = KeyType;
type UżycieKlucza = KeyUsage;
type TrybOpóźnienia = LatencyMode;
type UstawienieWyrównaniaLinii = LineAlignSetting;
type TrybBlokady = LockMode;
type StatusLogowania = LoginStatus;
type StanPołączeniaPortuMIDI = MIDIPortConnectionState;
type StanUrządzeniaPortuMIDI = MIDIPortDeviceState;
type TypPortuMIDI = MIDIPortType;
type TypDekodowaniaMediów = MediaDecodingType;
type RodzajUrządzeniaMedialnego = MediaDeviceKind;
type TypKodowaniaMediów = MediaEncodingType;
type TypWiadomościKluczaMediów = MediaKeyMessageType;
type PowódZamknięciaSesjiKluczaMediów = MediaKeySessionClosedReason;
type TypSesjiKluczaMediów = MediaKeySessionType;
type StatusKluczaMediów = MediaKeyStatus;
type WymógKluczyMediów = MediaKeysRequirement;
type AkcjaSesjiMediów = MediaSessionAction;
type StanOdtwarzaniaSesjiMediów = MediaSessionPlaybackState;
type StanŚcieżkiStrumieniaMediów = MediaStreamTrackState;
type TypPomiaruCzasuNawigacji = NavigationTimingType;
type TypNawigacji = NavigationType;
type KierunekPowiadomienia = NotificationDirection;
type UprawnienieDoPowiadomień = NotificationPermission;
type IdentyfikatorKontekstuRenderowaniaPozaEkranem = OffscreenRenderingContextId;
type FormatStrumieniaBitówOpus = OpusBitstreamFormat;
type TypOrientacji = OrientationType;
type TypOscylatora = OscillatorType;
type TypNadpróbkowania = OverSampleType;
type TypModeluPanoramowania = PanningModelType;
type ZakończeniePłatności = PaymentComplete;
type TypDostawyPłatności = PaymentShippingType;
type NazwaUprawnienia = PermissionName;
type StanUprawnienia = PermissionState;
type KierunekOdtwarzania = PlaybackDirection;
type UstawienieWyrównaniaPozycji = PositionAlignSetting;
type PredefiniowanaPrzestrzeńBarw = PredefinedColorSpace;
type WstępneMnożenieAlfa = PremultiplyAlpha;
type StylPrezentacji = PresentationStyle;
type TypPoświadczeniaKluczaPublicznego = PublicKeyCredentialType;
type NazwaKluczaSzyfrowaniaPowiadomieńPush = PushEncryptionKeyName;
type PolitykaPakietowaniaRTC = RTCBundlePolicy;
type StanKanałuDanychRTC = RTCDataChannelState;
type PreferencjaDegradacjiRTC = RTCDegradationPreference;
type RolaDtlsRTC = RTCDtlsRole;
type StanTransportuDtlsRTC = RTCDtlsTransportState;
type TypZakodowanejRamkiWideoRTC = RTCEncodedVideoFrameType;
type TypSzczegółuBłęduRTC = RTCErrorDetailType;
type TypKandydataIceRTC = RTCIceCandidateType;
type SkładnikIceRTC = RTCIceComponent;
type StanPołączeniaIceRTC = RTCIceConnectionState;
type StanZbieraczaIceRTC = RTCIceGathererState;
type StanZbieraniaIceRTC = RTCIceGatheringState;
type ProtokółIceRTC = RTCIceProtocol;
type RolaIceRTC = RTCIceRole;
type TypKandydataTcpIceRTC = RTCIceTcpCandidateType;
type PolitykaTransportuIceRTC = RTCIceTransportPolicy;
type StanTransportuIceRTC = RTCIceTransportState;
type StanPołączeniaRównorzędnegoRTC = RTCPeerConnectionState;
type TypPriorytetuRTC = RTCPriorityType;
type PowódOgraniczeniaJakościRTC = RTCQualityLimitationReason;
type PolitykaMultipleksowaniaRtcpRTC = RTCRtcpMuxPolicy;
type KierunekNadajnikaOdbiornikaRtpRTC = RTCRtpTransceiverDirection;
type StanTransportuSctpRTC = RTCSctpTransportState;
type TypSdpRTC = RTCSdpType;
type StanSygnalizacjiRTC = RTCSignalingState;
type StanParyKandydatówIceStatystykRTC = RTCStatsIceCandidatePairState;
type TypStatystykRTC = RTCStatsType;
type TrybCzytnikaCzytelnegoStrumienia = ReadableStreamReaderMode;
type TypCzytelnegoStrumienia = ReadableStreamType;
type StanGotowości = ReadyState;
type StanNagrywania = RecordingState;
type RedukcjaCzerwonychOczu = RedEyeReduction;
type PolitykaOdsyłacza = ReferrerPolicy;
type StanOdtwarzaniaZdalnego = RemotePlaybackState;
type PamięćPodręcznaŻądania = RequestCache;
type PoświadczeniaŻądania = RequestCredentials;
type PrzeznaczenieŻądania = RequestDestination;
type TrybŻądania = RequestMode;
type PriorytetŻądania = RequestPriority;
type PrzekierowanieŻądania = RequestRedirect;
type WymógKluczaRezydentnego = ResidentKeyRequirement;
type OpcjePudełkaObserwatoraRozmiaru = ResizeObserverBoxOptions;
type JakośćZmianyRozmiaru = ResizeQuality;
type TypOdpowiedzi = ResponseType;
type ZachowaniePrzewijania = ScrollBehavior;
type LogicznaPozycjaPrzewijania = ScrollLogicalPosition;
type PrzywracaniePrzewinięcia = ScrollRestoration;
type UstawieniePrzewijania = ScrollSetting;
type DyspozycjaZdarzeniaNaruszeniaPolitykiBezpieczeństwa = SecurityPolicyViolationEventDisposition;
type TrybZaznaczenia = SelectionMode;
type StanRobotnikaUsługowego = ServiceWorkerState;
type AktualizacjaRobotnikaUsługowegoPrzezPamięćPodręczną = ServiceWorkerUpdateViaCache;
type TrybKorzeniaCienia = ShadowRootMode;
type TrybPrzypisywaniaSzczelin = SlotAssignmentMode;
type KodBłęduSyntezyMowy = SpeechSynthesisErrorCode;
type RodzajŚcieżkiNapisów = TextTrackKind;
type TrybŚcieżkiNapisów = TextTrackMode;
type TypDotyku = TouchType;
type FunkcjaPrzenoszenia = TransferFunction;
type WymógWeryfikacjiUżytkownika = UserVerificationRequirement;
type BarwyPodstawoweWideo = VideoColorPrimaries;
type TrybPrzepływnościKoderaWideo = VideoEncoderBitrateMode;
type WyliczenieKierunkuKamery = VideoFacingModeEnum;
type WspółczynnikiMacierzyWideo = VideoMatrixCoefficients;
type FormatPikselaWideo = VideoPixelFormat;
type CharakterystykaPrzenoszeniaWideo = VideoTransferCharacteristics;
type TypBlokadyWygaszania = WakeLockType;
type PreferencjaMocyWebGL = WebGLPowerPreference;
type KontrolaPrzeciążeniaTransportuSieciowego = WebTransportCongestionControl;
type ŹródłoBłęduTransportuSieciowego = WebTransportErrorSource;
type TypRobotnika = WorkerType;
type TypPoleceniaZapisu = WriteCommandType;
type TypOdpowiedziŻądaniaXMLHttp = XMLHttpRequestResponseType;
type IteratorDanychFormularza<T> = FormDataIterator<T>;
type IteratorNagłówków<T> = HeadersIterator<T>;
type IteratorMapyStatusówKluczyMediów<T> = MediaKeyStatusMapIterator<T>;
type IteratorMapyWłaściwościStyluTylkoDoOdczytu<T> = StylePropertyMapReadOnlyIterator<T>;
type IteratorParametrówWyszukiwaniaURL<T> = URLSearchParamsIterator<T>;
type IteratorAsynchronicznyUchwytuKataloguSystemuPlików<T> = FileSystemDirectoryHandleAsyncIterator<T>;
type IteratorAsynchronicznyCzytelnegoStrumienia<T> = ReadableStreamAsyncIterator<T>;
var FiltrWęzłów: typeof NodeFilter;
var SygnałPrzerwania: typeof AbortSignal;
var ZakresAbstrakcyjny: typeof AbstractRange;
// @tłumaczy AnalyserNode
var WęzełAnalizatora: {
    new(context: BaseAudioContext, options?: (AnalyserOptions | polskie.We_AnalyserOptions)): AnalyserNode;
  } & typeof AnalyserNode;
var Animacja: typeof Animation;
var EfektAnimacji: typeof AnimationEffect;
// @tłumaczy AnimationEvent
var ZdarzenieAnimacji: {
    new(type: string, animationEventInitDict?: (AnimationEventInit | polskie.We_AnimationEventInit)): AnimationEvent;
  } & typeof AnimationEvent;
// @tłumaczy AnimationPlaybackEvent
var ZdarzenieOdtwarzaniaAnimacji: {
    new(type: string, eventInitDict?: (AnimationPlaybackEventInit | polskie.We_AnimationPlaybackEventInit)): AnimationPlaybackEvent;
  } & typeof AnimationPlaybackEvent;
var OśCzasuAnimacji: typeof AnimationTimeline;
var AtrybutDOM: typeof Attr;
// @tłumaczy AudioBuffer
var BuforDźwięku: {
    new(options: (AudioBufferOptions | polskie.We_AudioBufferOptions)): AudioBuffer;
  } & typeof AudioBuffer;
// @tłumaczy AudioBufferSourceNode
var WęzełŹródłaBuforaDźwięku: {
    new(context: BaseAudioContext, options?: (AudioBufferSourceOptions | polskie.We_AudioBufferSourceOptions)): AudioBufferSourceNode;
  } & typeof AudioBufferSourceNode;
// @tłumaczy AudioContext
var KontekstDźwięku: {
    new(contextOptions?: (AudioContextOptions | polskie.We_AudioContextOptions)): AudioContext;
  } & typeof AudioContext;
// @tłumaczy AudioData
var DaneDźwiękowe: {
    new(init: (AudioDataInit | polskie.We_AudioDataInit)): AudioData;
  } & typeof AudioData;
// @tłumaczy AudioDecoder
var DekoderDźwięku: {
    new(init: (AudioDecoderInit | polskie.We_AudioDecoderInit)): AudioDecoder;
    isConfigSupported(config: (AudioDecoderConfig | polskie.We_AudioDecoderConfig)): Promise<(AudioDecoderSupport & polskie.Wy_AudioDecoderSupport)>;
  } & typeof AudioDecoder;
var WęzełDocelowyDźwięku: typeof AudioDestinationNode;
// @tłumaczy AudioEncoder
var KoderDźwięku: {
    new(init: (AudioEncoderInit | polskie.We_AudioEncoderInit)): AudioEncoder;
    isConfigSupported(config: (AudioEncoderConfig | polskie.We_AudioEncoderConfig)): Promise<(AudioEncoderSupport & polskie.Wy_AudioEncoderSupport)>;
  } & typeof AudioEncoder;
var SłuchaczDźwięku: typeof AudioListener;
var WęzełDźwięku: typeof AudioNode;
var ParametrDźwięku: typeof AudioParam;
var MapaParametrówDźwięku: typeof AudioParamMap;
// @tłumaczy AudioProcessingEvent
var ZdarzeniePrzetwarzaniaDźwięku: {
    new(type: string, eventInitDict: (AudioProcessingEventInit | polskie.We_AudioProcessingEventInit)): AudioProcessingEvent;
  } & typeof AudioProcessingEvent;
var WęzełZaplanowanegoŹródłaDźwięku: typeof AudioScheduledSourceNode;
var MiniRobotnikDźwięku: typeof AudioWorklet;
// @tłumaczy AudioWorkletNode
var WęzełMiniRobotnikaDźwięku: {
    new(context: BaseAudioContext, name: string, options?: (AudioWorkletNodeOptions | polskie.We_AudioWorkletNodeOptions)): AudioWorkletNode;
  } & typeof AudioWorkletNode;
var OdpowiedźAsercjiUwierzytelniacza: typeof AuthenticatorAssertionResponse;
var OdpowiedźAtestacjiUwierzytelniacza: typeof AuthenticatorAttestationResponse;
var OdpowiedźUwierzytelniacza: typeof AuthenticatorResponse;
var WłaściwośćPaska: typeof BarProp;
var BazowyKontekstDźwięku: typeof BaseAudioContext;
var ZdarzeniePrzedOpuszczeniemStrony: typeof BeforeUnloadEvent;
// @tłumaczy BiquadFilterNode
var WęzełFiltruBikwadratowego: {
    new(context: BaseAudioContext, options?: (BiquadFilterOptions | polskie.We_BiquadFilterOptions)): BiquadFilterNode;
  } & typeof BiquadFilterNode;
// @tłumaczy Blob
var DaneBinarne: {
    new(blobParts?: BlobPart[], options?: (BlobPropertyBag | polskie.We_BlobPropertyBag)): Blob;
  } & typeof Blob;
// @tłumaczy BlobEvent
var ZdarzenieDanychBinarnych: {
    new(type: string, eventInitDict: (BlobEventInit | polskie.We_BlobEventInit)): BlobEvent;
  } & typeof BlobEvent;
var KanałRozgłoszeniowy: typeof BroadcastChannel;
// @tłumaczy ByteLengthQueuingStrategy
var StrategiaKolejkowaniaWgDługościBajtów: {
    new(init: (QueuingStrategyInit | polskie.We_QueuingStrategyInit)): ByteLengthQueuingStrategy;
  } & typeof ByteLengthQueuingStrategy;
var SekcjaCDATA: typeof CDATASection;
var TreśćRaportuNaruszeniaCSP: typeof CSPViolationReportBody;
var AnimacjaCSS: typeof CSSAnimation;
var RegułaWarunkowaCSS: typeof CSSConditionRule;
var RegułaKontenerowaCSS: typeof CSSContainerRule;
var RegułaStyluLicznikaCSS: typeof CSSCounterStyleRule;
var RegułaKrojuCzcionkiCSS: typeof CSSFontFaceRule;
var RegułaWartościCechCzcionkiCSS: typeof CSSFontFeatureValuesRule;
var RegułaWartościPaletyCzcionkiCSS: typeof CSSFontPaletteValuesRule;
var RegułaGrupującaCSS: typeof CSSGroupingRule;
var WartośćObrazuCSS: typeof CSSImageValue;
var RegułaImportuCSS: typeof CSSImportRule;
var RegułaKlatkiKluczowejCSS: typeof CSSKeyframeRule;
var RegułaKlatekKluczowychCSS: typeof CSSKeyframesRule;
var WartośćSłowaKluczowegoCSS: typeof CSSKeywordValue;
var RegułaBlokuWarstwyCSS: typeof CSSLayerBlockRule;
var RegułaDeklaracjiWarstwyCSS: typeof CSSLayerStatementRule;
var MatematyczneOgraniczenieCSS: typeof CSSMathClamp;
var MatematyczneOdwrócenieCSS: typeof CSSMathInvert;
var MatematyczneMaksimumCSS: typeof CSSMathMax;
var MatematyczneMinimumCSS: typeof CSSMathMin;
var MatematycznaNegacjaCSS: typeof CSSMathNegate;
var IloczynMatematycznyCSS: typeof CSSMathProduct;
var SumaMatematycznaCSS: typeof CSSMathSum;
var WartośćMatematycznaCSS: typeof CSSMathValue;
// @tłumaczy CSSMatrixComponent
var SkładnikMacierzyCSS: {
    new(matrix: DOMMatrixReadOnly, options?: (CSSMatrixComponentOptions | polskie.We_CSSMatrixComponentOptions)): CSSMatrixComponent;
  } & typeof CSSMatrixComponent;
var RegułaMediówCSS: typeof CSSMediaRule;
var RegułaPrzestrzeniNazwCSS: typeof CSSNamespaceRule;
var ZagnieżdżoneDeklaracjeCSS: typeof CSSNestedDeclarations;
var TablicaLiczbowaCSS: typeof CSSNumericArray;
var WartośćLiczbowaCSS: typeof CSSNumericValue;
var RegułaStronyCSS: typeof CSSPageRule;
var PerspektywaCSS: typeof CSSPerspective;
var RegułaWłaściwościCSS: typeof CSSPropertyRule;
var ObrótCSS: typeof CSSRotate;
var RegułaCSS: typeof CSSRule;
var ListaRegułCSS: typeof CSSRuleList;
var SkalowanieCSS: typeof CSSScale;
var RegułaZasięguCSS: typeof CSSScopeRule;
var PochylenieCSS: typeof CSSSkew;
var PochylenieCSSwX: typeof CSSSkewX;
var PochylenieCSSwY: typeof CSSSkewY;
var RegułaStylówPoczątkowychCSS: typeof CSSStartingStyleRule;
var DeklaracjaStyluCSS: typeof CSSStyleDeclaration;
var RegułaStyluCSS: typeof CSSStyleRule;
// @tłumaczy CSSStyleSheet
var ArkuszStylówCSS: {
    new(options?: (CSSStyleSheetInit | polskie.We_CSSStyleSheetInit)): CSSStyleSheet;
  } & typeof CSSStyleSheet;
var WartośćStyluCSS: typeof CSSStyleValue;
var RegułaObsługiwaniaCSS: typeof CSSSupportsRule;
var SkładnikPrzekształceniaCSS: typeof CSSTransformComponent;
var WartośćPrzekształceniaCSS: typeof CSSTransformValue;
var PrzejścieCSS: typeof CSSTransition;
var PrzesunięcieCSS: typeof CSSTranslate;
var WartośćZJednostkąCSS: typeof CSSUnitValue;
var NieprzetworzonaWartośćCSS: typeof CSSUnparsedValue;
var WartośćOdwołaniaDoZmiennejCSS: typeof CSSVariableReferenceValue;
var RegułaPrzejściaWidokuCSS: typeof CSSViewTransitionRule;
var PamięćPodręczna: typeof Cache;
var MagazynPamięciPodręcznych: typeof CacheStorage;
var ŚcieżkaStrumieniaMediówZPłótna: typeof CanvasCaptureMediaStreamTrack;
var GradientPłótna: typeof CanvasGradient;
var WzórPłótna: typeof CanvasPattern;
var KontekstRenderowaniaPłótna2D: typeof CanvasRenderingContext2D;
var PozycjaKursoraTekstowego: typeof CaretPosition;
// @tłumaczy ChannelMergerNode
var WęzełScalaniaKanałów: {
    new(context: BaseAudioContext, options?: (ChannelMergerOptions | polskie.We_ChannelMergerOptions)): ChannelMergerNode;
  } & typeof ChannelMergerNode;
// @tłumaczy ChannelSplitterNode
var WęzełRozdzielaniaKanałów: {
    new(context: BaseAudioContext, options?: (ChannelSplitterOptions | polskie.We_ChannelSplitterOptions)): ChannelSplitterNode;
  } & typeof ChannelSplitterNode;
var DaneZnakowe: typeof CharacterData;
var Schowek: typeof Clipboard;
// @tłumaczy ClipboardEvent
var ZdarzenieSchowka: {
    new(type: string, eventInitDict?: (ClipboardEventInit | polskie.We_ClipboardEventInit)): ClipboardEvent;
  } & typeof ClipboardEvent;
// @tłumaczy ClipboardItem
var ElementSchowka: {
    new(items: Record<string, string | Blob | PromiseLike<string | Blob>>, options?: (ClipboardItemOptions | polskie.We_ClipboardItemOptions)): ClipboardItem;
  } & typeof ClipboardItem;
// @tłumaczy CloseEvent
var ZdarzenieZamknięcia: {
    new(type: string, eventInitDict?: (CloseEventInit | polskie.We_CloseEventInit)): CloseEvent;
  } & typeof CloseEvent;
var Komentarz: typeof Comment;
// @tłumaczy CompositionEvent
var ZdarzenieKompozycji: {
    new(type: string, eventInitDict?: (CompositionEventInit | polskie.We_CompositionEventInit)): CompositionEvent;
  } & typeof CompositionEvent;
var StrumieńKompresji: typeof CompressionStream;
// @tłumaczy ConstantSourceNode
var WęzełStałegoŹródła: {
    new(context: BaseAudioContext, options?: (ConstantSourceOptions | polskie.We_ConstantSourceOptions)): ConstantSourceNode;
  } & typeof ConstantSourceNode;
// @tłumaczy ContentVisibilityAutoStateChangeEvent
var ZdarzenieZmianyStanuAutomatycznejWidocznościTreści: {
    new(type: string, eventInitDict?: (ContentVisibilityAutoStateChangeEventInit | polskie.We_ContentVisibilityAutoStateChangeEventInit)): ContentVisibilityAutoStateChangeEvent;
  } & typeof ContentVisibilityAutoStateChangeEvent;
// @tłumaczy ConvolverNode
var WęzełSplotu: {
    new(context: BaseAudioContext, options?: (ConvolverOptions | polskie.We_ConvolverOptions)): ConvolverNode;
  } & typeof ConvolverNode;
// @tłumaczy CookieChangeEvent
var ZdarzenieZmianyCiasteczek: {
    new(type: string, eventInitDict?: (CookieChangeEventInit | polskie.We_CookieChangeEventInit)): CookieChangeEvent;
  } & typeof CookieChangeEvent;
var MagazynCiasteczek: typeof CookieStore;
var MenedżerMagazynuCiasteczek: typeof CookieStoreManager;
// @tłumaczy CountQueuingStrategy
var StrategiaKolejkowaniaWgLiczby: {
    new(init: (QueuingStrategyInit | polskie.We_QueuingStrategyInit)): CountQueuingStrategy;
  } & typeof CountQueuingStrategy;
var Poświadczenie: typeof Credential;
var KontenerPoświadczeń: typeof CredentialsContainer;
var Kryptografia: typeof Crypto;
var KluczKryptograficzny: typeof CryptoKey;
var RejestrWłasnychElementów: typeof CustomElementRegistry;
// @tłumaczy CustomEvent
var WłasneZdarzenie: {
    new<T>(type: string, eventInitDict?: (CustomEventInit<T> | polskie.We_CustomEventInit<T>)): CustomEvent<T>;
  } & typeof CustomEvent;
var ZbiórWłasnychStanów: typeof CustomStateSet;
var WyjątekDOM: typeof DOMException;
var ImplementacjaDOM: typeof DOMImplementation;
// @tłumaczy DOMMatrix
var MacierzDOM: {
    fromMatrix(other?: (DOMMatrixInit | polskie.We_DOMMatrixInit)): DOMMatrix;
  } & typeof DOMMatrix;
var MacierzSVG: typeof SVGMatrix;
var MacierzCSSWebKit: typeof WebKitCSSMatrix;
// @tłumaczy DOMMatrixReadOnly
var MacierzDOMTylkoDoOdczytu: {
    fromMatrix(other?: (DOMMatrixInit | polskie.We_DOMMatrixInit)): DOMMatrixReadOnly;
  } & typeof DOMMatrixReadOnly;
var ParserDOM: typeof DOMParser;
// @tłumaczy DOMPoint
var PunktDOM: {
    fromPoint(other?: (DOMPointInit | polskie.We_DOMPointInit)): DOMPoint;
  } & typeof DOMPoint;
var PunktSVG: typeof SVGPoint;
// @tłumaczy DOMPointReadOnly
var PunktDOMTylkoDoOdczytu: {
    fromPoint(other?: (DOMPointInit | polskie.We_DOMPointInit)): DOMPointReadOnly;
  } & typeof DOMPointReadOnly;
// @tłumaczy DOMQuad
var CzworokątDOM: {
    new(p1?: (DOMPointInit | polskie.We_DOMPointInit), p2?: (DOMPointInit | polskie.We_DOMPointInit), p3?: (DOMPointInit | polskie.We_DOMPointInit), p4?: (DOMPointInit | polskie.We_DOMPointInit)): DOMQuad;
    fromQuad(other?: (DOMQuadInit | polskie.We_DOMQuadInit)): DOMQuad;
    fromRect(other?: (DOMRectInit | polskie.We_DOMRectInit)): DOMQuad;
  } & typeof DOMQuad;
// @tłumaczy DOMRect
var ProstokątDOM: {
    fromRect(other?: (DOMRectInit | polskie.We_DOMRectInit)): DOMRect;
  } & typeof DOMRect;
var ProstokątSVG: typeof SVGRect;
var ListaProstokątówDOM: typeof DOMRectList;
// @tłumaczy DOMRectReadOnly
var ProstokątDOMTylkoDoOdczytu: {
    fromRect(other?: (DOMRectInit | polskie.We_DOMRectInit)): DOMRectReadOnly;
  } & typeof DOMRectReadOnly;
var ListaCiągówDOM: typeof DOMStringList;
var MapaCiągówDOM: typeof DOMStringMap;
var ListaŻetonówDOM: typeof DOMTokenList;
var PrzesyłDanych: typeof DataTransfer;
var ElementPrzesyłuDanych: typeof DataTransferItem;
var ListaElementówPrzesyłuDanych: typeof DataTransferItemList;
var StrumieńDekompresji: typeof DecompressionStream;
// @tłumaczy DelayNode
var WęzełOpóźnienia: {
    new(context: BaseAudioContext, options?: (DelayOptions | polskie.We_DelayOptions)): DelayNode;
  } & typeof DelayNode;
// @tłumaczy DeviceMotionEvent
var ZdarzenieRuchuUrządzenia: {
    new(type: string, eventInitDict?: (DeviceMotionEventInit | polskie.We_DeviceMotionEventInit)): DeviceMotionEvent;
  } & typeof DeviceMotionEvent;
// @tłumaczy DeviceOrientationEvent
var ZdarzenieOrientacjiUrządzenia: {
    new(type: string, eventInitDict?: (DeviceOrientationEventInit | polskie.We_DeviceOrientationEventInit)): DeviceOrientationEvent;
  } & typeof DeviceOrientationEvent;
var Dokument: typeof Document;
var FragmentDokumentu: typeof DocumentFragment;
// @tłumaczy DocumentTimeline
var OśCzasuDokumentu: {
    new(options?: (DocumentTimelineOptions | polskie.We_DocumentTimelineOptions)): DocumentTimeline;
  } & typeof DocumentTimeline;
var TypDokumentu: typeof DocumentType;
// @tłumaczy DragEvent
var ZdarzeniePrzeciągania: {
    new(type: string, eventInitDict?: (DragEventInit | polskie.We_DragEventInit)): DragEvent;
  } & typeof DragEvent;
// @tłumaczy DynamicsCompressorNode
var WęzełKompresoraDynamiki: {
    new(context: BaseAudioContext, options?: (DynamicsCompressorOptions | polskie.We_DynamicsCompressorOptions)): DynamicsCompressorNode;
  } & typeof DynamicsCompressorNode;
var WnętrzeElementu: typeof ElementInternals;
// @tłumaczy EncodedAudioChunk
var ZakodowanyFragmentDźwięku: {
    new(init: (EncodedAudioChunkInit | polskie.We_EncodedAudioChunkInit)): EncodedAudioChunk;
  } & typeof EncodedAudioChunk;
// @tłumaczy EncodedVideoChunk
var ZakodowanyFragmentWideo: {
    new(init: (EncodedVideoChunkInit | polskie.We_EncodedVideoChunkInit)): EncodedVideoChunk;
  } & typeof EncodedVideoChunk;
// @tłumaczy ErrorEvent
var ZdarzenieBłędu: {
    new(type: string, eventInitDict?: (ErrorEventInit | polskie.We_ErrorEventInit)): ErrorEvent;
  } & typeof ErrorEvent;
// @tłumaczy Event
var Zdarzenie: {
    new(type: string, eventInitDict?: (EventInit | polskie.We_EventInit)): Event;
  } & typeof Event;
var LicznikiZdarzeń: typeof EventCounts;
// @tłumaczy EventSource
var ŹródłoZdarzeń: {
    new(url: string | URL, eventSourceInitDict?: (EventSourceInit | polskie.We_EventSourceInit)): EventSource;
  } & typeof EventSource;
var CelZdarzeń: typeof EventTarget;
var Zewnętrzny: typeof External;
// @tłumaczy File
var Plik: {
    new(fileBits: BlobPart[], fileName: string, options?: (FilePropertyBag | polskie.We_FilePropertyBag)): File;
  } & typeof File;
var ListaPlików: typeof FileList;
var CzytnikPlików: typeof FileReader;
var SystemPlików: typeof FileSystem;
var WpisKataloguSystemuPlików: typeof FileSystemDirectoryEntry;
var UchwytKataloguSystemuPlików: typeof FileSystemDirectoryHandle;
var CzytnikKataloguSystemuPlików: typeof FileSystemDirectoryReader;
var WpisSystemuPlików: typeof FileSystemEntry;
var WpisPlikuSystemuPlików: typeof FileSystemFileEntry;
var UchwytPlikuSystemuPlików: typeof FileSystemFileHandle;
var UchwytSystemuPlików: typeof FileSystemHandle;
var ZapisywalnyStrumieńPlikuSystemuPlików: typeof FileSystemWritableFileStream;
// @tłumaczy FocusEvent
var ZdarzenieFokusu: {
    new(type: string, eventInitDict?: (FocusEventInit | polskie.We_FocusEventInit)): FocusEvent;
  } & typeof FocusEvent;
// @tłumaczy FontFace
var KrójCzcionki: {
    new(family: string, source: string | BufferSource, descriptors?: (FontFaceDescriptors | polskie.We_FontFaceDescriptors)): FontFace;
  } & typeof FontFace;
var ZbiórKrojówCzcionek: typeof FontFaceSet;
// @tłumaczy FontFaceSetLoadEvent
var ZdarzenieŁadowaniaZbioruKrojówCzcionek: {
    new(type: string, eventInitDict?: (FontFaceSetLoadEventInit | polskie.We_FontFaceSetLoadEventInit)): FontFaceSetLoadEvent;
  } & typeof FontFaceSetLoadEvent;
var DaneFormularza: typeof FormData;
// @tłumaczy FormDataEvent
var ZdarzenieDanychFormularza: {
    new(type: string, eventInitDict: (FormDataEventInit | polskie.We_FormDataEventInit)): FormDataEvent;
  } & typeof FormDataEvent;
var DyrektywaFragmentu: typeof FragmentDirective;
// @tłumaczy GainNode
var WęzełWzmocnienia: {
    new(context: BaseAudioContext, options?: (GainOptions | polskie.We_GainOptions)): GainNode;
  } & typeof GainNode;
var PadDoGier: typeof Gamepad;
var PrzyciskPada: typeof GamepadButton;
// @tłumaczy GamepadEvent
var ZdarzeniePada: {
    new(type: string, eventInitDict: (GamepadEventInit | polskie.We_GamepadEventInit)): GamepadEvent;
  } & typeof GamepadEvent;
var SiłownikHaptycznyPada: typeof GamepadHapticActuator;
var Geolokalizacja: typeof Geolocation;
var WspółrzędneGeolokalizacji: typeof GeolocationCoordinates;
var PozycjaGeolokalizacji: typeof GeolocationPosition;
var BłądPozycjiGeolokalizacji: typeof GeolocationPositionError;
var KolekcjaWszystkichElementówHTML: typeof HTMLAllCollection;
var ElementKotwicyHTML: typeof HTMLAnchorElement;
var ElementObszaruHTML: typeof HTMLAreaElement;
var ElementDźwiękuHTML: typeof HTMLAudioElement;
var ElementZłamaniaWierszaHTML: typeof HTMLBRElement;
var ElementBazyHTML: typeof HTMLBaseElement;
var ElementTreściHTML: typeof HTMLBodyElement;
var ElementPrzyciskuHTML: typeof HTMLButtonElement;
var ElementPłótnaHTML: typeof HTMLCanvasElement;
var KolekcjaHTML: typeof HTMLCollection;
var ElementListyDefinicjiHTML: typeof HTMLDListElement;
var ElementDanychHTML: typeof HTMLDataElement;
var ElementListyDanychHTML: typeof HTMLDataListElement;
var ElementSzczegółówHTML: typeof HTMLDetailsElement;
var ElementDialoguHTML: typeof HTMLDialogElement;
var ElementKataloguHTML: typeof HTMLDirectoryElement;
var ElementBlokuHTML: typeof HTMLDivElement;
var DokumentHTML: typeof HTMLDocument;
var ElementHTML: typeof HTMLElement;
var ElementOsadzeniaHTML: typeof HTMLEmbedElement;
var ElementZestawuPólHTML: typeof HTMLFieldSetElement;
var ElementCzcionkiHTML: typeof HTMLFontElement;
var KolekcjaKontrolekFormularzaHTML: typeof HTMLFormControlsCollection;
var ElementFormularzaHTML: typeof HTMLFormElement;
var ElementRamkiHTML: typeof HTMLFrameElement;
var ElementZestawuRamekHTML: typeof HTMLFrameSetElement;
var ElementLiniiPoziomejHTML: typeof HTMLHRElement;
var ElementNagłówkaDokumentuHTML: typeof HTMLHeadElement;
var ElementNagłówkaHTML: typeof HTMLHeadingElement;
var ElementKorzeniaHTML: typeof HTMLHtmlElement;
var ElementRamkiPływającejHTML: typeof HTMLIFrameElement;
var ElementObrazuHTML: typeof HTMLImageElement;
var ElementWejściaHTML: typeof HTMLInputElement;
var ElementPozycjiListyHTML: typeof HTMLLIElement;
var ElementEtykietyHTML: typeof HTMLLabelElement;
var ElementLegendyHTML: typeof HTMLLegendElement;
var ElementOdnośnikaHTML: typeof HTMLLinkElement;
var ElementMapyHTML: typeof HTMLMapElement;
var ElementPrzewijanegoTekstuHTML: typeof HTMLMarqueeElement;
var ElementMediówHTML: typeof HTMLMediaElement;
var ElementMenuHTML: typeof HTMLMenuElement;
var ElementMetadanychHTML: typeof HTMLMetaElement;
var ElementMiernikaHTML: typeof HTMLMeterElement;
var ElementModyfikacjiHTML: typeof HTMLModElement;
var ElementListyNumerowanejHTML: typeof HTMLOListElement;
var ElementObiektuHTML: typeof HTMLObjectElement;
var ElementGrupyOpcjiHTML: typeof HTMLOptGroupElement;
var ElementOpcjiHTML: typeof HTMLOptionElement;
var KolekcjaOpcjiHTML: typeof HTMLOptionsCollection;
var ElementWyjściaHTML: typeof HTMLOutputElement;
var ElementAkapituHTML: typeof HTMLParagraphElement;
var ElementParametruHTML: typeof HTMLParamElement;
var ElementIlustracjiHTML: typeof HTMLPictureElement;
var ElementTekstuSformatowanegoHTML: typeof HTMLPreElement;
var ElementPostępuHTML: typeof HTMLProgressElement;
var ElementCytatuHTML: typeof HTMLQuoteElement;
var ElementSkryptuHTML: typeof HTMLScriptElement;
var ElementWyboruHTML: typeof HTMLSelectElement;
var ElementSzczelinyHTML: typeof HTMLSlotElement;
var ElementŹródłaHTML: typeof HTMLSourceElement;
var ElementWLiniiHTML: typeof HTMLSpanElement;
var ElementStyluHTML: typeof HTMLStyleElement;
var ElementPodpisuTabeliHTML: typeof HTMLTableCaptionElement;
var ElementKomórkiTabeliHTML: typeof HTMLTableCellElement;
var ElementKolumnyTabeliHTML: typeof HTMLTableColElement;
var ElementTabeliHTML: typeof HTMLTableElement;
var ElementWierszaTabeliHTML: typeof HTMLTableRowElement;
var ElementSekcjiTabeliHTML: typeof HTMLTableSectionElement;
var ElementSzablonuHTML: typeof HTMLTemplateElement;
var ElementObszaruTekstowegoHTML: typeof HTMLTextAreaElement;
var ElementCzasuHTML: typeof HTMLTimeElement;
var ElementTytułuHTML: typeof HTMLTitleElement;
var ElementŚcieżkiHTML: typeof HTMLTrackElement;
var ElementListyPunktowanejHTML: typeof HTMLUListElement;
var ElementNieznanyHTML: typeof HTMLUnknownElement;
var ElementWideoHTML: typeof HTMLVideoElement;
// @tłumaczy HashChangeEvent
var ZdarzenieZmianyFragmentuAdresu: {
    new(type: string, eventInitDict?: (HashChangeEventInit | polskie.We_HashChangeEventInit)): HashChangeEvent;
  } & typeof HashChangeEvent;
var Nagłówki: typeof Headers;
var Wyróżnienie: typeof Highlight;
var RejestrWyróżnień: typeof HighlightRegistry;
var Historia: typeof History;
var KursorIDB: typeof IDBCursor;
var KursorZWartościąIDB: typeof IDBCursorWithValue;
var BazaDanychIDB: typeof IDBDatabase;
var FabrykaIDB: typeof IDBFactory;
var IndeksIDB: typeof IDBIndex;
var ZakresKluczyIDB: typeof IDBKeyRange;
var MagazynObiektówIDB: typeof IDBObjectStore;
var ŻądanieOtwarciaBazyIDB: typeof IDBOpenDBRequest;
var ŻądanieIDB: typeof IDBRequest;
var TransakcjaIDB: typeof IDBTransaction;
// @tłumaczy IDBVersionChangeEvent
var ZdarzenieZmianyWersjiIDB: {
    new(type: string, eventInitDict?: (IDBVersionChangeEventInit | polskie.We_IDBVersionChangeEventInit)): IDBVersionChangeEvent;
  } & typeof IDBVersionChangeEvent;
// @tłumaczy IIRFilterNode
var WęzełFiltruIIR: {
    new(context: BaseAudioContext, options: (IIRFilterOptions | polskie.We_IIRFilterOptions)): IIRFilterNode;
  } & typeof IIRFilterNode;
var TerminBezczynności: typeof IdleDeadline;
var BitmapaObrazu: typeof ImageBitmap;
var KontekstRenderowaniaBitmapyObrazu: typeof ImageBitmapRenderingContext;
var PrzechwytywanieObrazu: typeof ImageCapture;
// @tłumaczy ImageData
var DaneObrazu: {
    new(sw: number, sh: number, settings?: (ImageDataSettings | polskie.We_ImageDataSettings)): ImageData;
    new(data: ImageDataArray, sw: number, sh?: number, settings?: (ImageDataSettings | polskie.We_ImageDataSettings)): ImageData;
  } & typeof ImageData;
// @tłumaczy ImageDecoder
var DekoderObrazu: {
    new(init: (ImageDecoderInit | polskie.We_ImageDecoderInit)): ImageDecoder;
  } & typeof ImageDecoder;
var ŚcieżkaObrazu: typeof ImageTrack;
var ListaŚcieżekObrazu: typeof ImageTrackList;
var InformacjeOUrządzeniuWejściowym: typeof InputDeviceInfo;
// @tłumaczy InputEvent
var ZdarzenieWejścia: {
    new(type: string, eventInitDict?: (InputEventInit | polskie.We_InputEventInit)): InputEvent;
  } & typeof InputEvent;
// @tłumaczy IntersectionObserver
var ObserwatorPrzecięć: {
    new(callback: IntersectionObserverCallback, options?: (IntersectionObserverInit | polskie.We_IntersectionObserverInit)): IntersectionObserver;
  } & typeof IntersectionObserver;
var WpisObserwatoraPrzecięć: typeof IntersectionObserverEntry;
// @tłumaczy KeyboardEvent
var ZdarzenieKlawiatury: {
    new(type: string, eventInitDict?: (KeyboardEventInit | polskie.We_KeyboardEventInit)): KeyboardEvent;
  } & typeof KeyboardEvent;
// @tłumaczy KeyframeEffect
var EfektKlatekKluczowych: {
    new(target: Element | null, keyframes: (Keyframe | polskie.We_Keyframe)[] | (PropertyIndexedKeyframes | polskie.We_PropertyIndexedKeyframes) | null, options?: number | (KeyframeEffectOptions | polskie.We_KeyframeEffectOptions)): KeyframeEffect;
    new(source: KeyframeEffect): KeyframeEffect;
  } & typeof KeyframeEffect;
var NajwiększeWyrenderowanieTreści: typeof LargestContentfulPaint;
var Lokalizacja: typeof Location;
var Blokada: typeof Lock;
var MenedżerBlokad: typeof LockManager;
var DostępMIDI: typeof MIDIAccess;
// @tłumaczy MIDIConnectionEvent
var ZdarzeniePołączeniaMIDI: {
    new(type: string, eventInitDict?: (MIDIConnectionEventInit | polskie.We_MIDIConnectionEventInit)): MIDIConnectionEvent;
  } & typeof MIDIConnectionEvent;
var WejścieMIDI: typeof MIDIInput;
var MapaWejśćMIDI: typeof MIDIInputMap;
// @tłumaczy MIDIMessageEvent
var ZdarzenieWiadomościMIDI: {
    new(type: string, eventInitDict?: (MIDIMessageEventInit | polskie.We_MIDIMessageEventInit)): MIDIMessageEvent;
  } & typeof MIDIMessageEvent;
var WyjścieMIDI: typeof MIDIOutput;
var MapaWyjśćMIDI: typeof MIDIOutputMap;
var PortMIDI: typeof MIDIPort;
var ElementMathML: typeof MathMLElement;
var MożliwościMediów: typeof MediaCapabilities;
var InformacjeOUrządzeniuMedialnym: typeof MediaDeviceInfo;
var UrządzeniaMedialne: typeof MediaDevices;
// @tłumaczy MediaElementAudioSourceNode
var WęzełŹródłaDźwiękuElementuMediów: {
    new(context: AudioContext, options: (MediaElementAudioSourceOptions | polskie.We_MediaElementAudioSourceOptions)): MediaElementAudioSourceNode;
  } & typeof MediaElementAudioSourceNode;
// @tłumaczy MediaEncryptedEvent
var ZdarzenieZaszyfrowanychMediów: {
    new(type: string, eventInitDict?: (MediaEncryptedEventInit | polskie.We_MediaEncryptedEventInit)): MediaEncryptedEvent;
  } & typeof MediaEncryptedEvent;
var BłądMediów: typeof MediaError;
// @tłumaczy MediaKeyMessageEvent
var ZdarzenieWiadomościKluczaMediów: {
    new(type: string, eventInitDict: (MediaKeyMessageEventInit | polskie.We_MediaKeyMessageEventInit)): MediaKeyMessageEvent;
  } & typeof MediaKeyMessageEvent;
var SesjaKluczaMediów: typeof MediaKeySession;
var MapaStatusówKluczyMediów: typeof MediaKeyStatusMap;
var DostępDoSystemuKluczyMediów: typeof MediaKeySystemAccess;
var KluczeMediów: typeof MediaKeys;
var ListaMediów: typeof MediaList;
// @tłumaczy MediaMetadata
var MetadaneMediów: {
    new(init?: (MediaMetadataInit | polskie.We_MediaMetadataInit)): MediaMetadata;
  } & typeof MediaMetadata;
var ListaZapytańOMedia: typeof MediaQueryList;
// @tłumaczy MediaQueryListEvent
var ZdarzenieListyZapytańOMedia: {
    new(type: string, eventInitDict?: (MediaQueryListEventInit | polskie.We_MediaQueryListEventInit)): MediaQueryListEvent;
  } & typeof MediaQueryListEvent;
// @tłumaczy MediaRecorder
var RejestratorMediów: {
    new(stream: MediaStream, options?: (MediaRecorderOptions | polskie.We_MediaRecorderOptions)): MediaRecorder;
  } & typeof MediaRecorder;
var SesjaMediów: typeof MediaSession;
var ŹródłoMediów: typeof MediaSource;
var UchwytŹródłaMediów: typeof MediaSourceHandle;
var StrumieńMediów: typeof MediaStream;
// @tłumaczy MediaStreamAudioDestinationNode
var WęzełDocelowyDźwiękuStrumieniaMediów: {
    new(context: AudioContext, options?: (AudioNodeOptions | polskie.We_AudioNodeOptions)): MediaStreamAudioDestinationNode;
  } & typeof MediaStreamAudioDestinationNode;
// @tłumaczy MediaStreamAudioSourceNode
var WęzełŹródłaDźwiękuStrumieniaMediów: {
    new(context: AudioContext, options: (MediaStreamAudioSourceOptions | polskie.We_MediaStreamAudioSourceOptions)): MediaStreamAudioSourceNode;
  } & typeof MediaStreamAudioSourceNode;
var ŚcieżkaStrumieniaMediów: typeof MediaStreamTrack;
// @tłumaczy MediaStreamTrackEvent
var ZdarzenieŚcieżkiStrumieniaMediów: {
    new(type: string, eventInitDict: (MediaStreamTrackEventInit | polskie.We_MediaStreamTrackEventInit)): MediaStreamTrackEvent;
  } & typeof MediaStreamTrackEvent;
var KanałWiadomości: typeof MessageChannel;
// @tłumaczy MessageEvent
var ZdarzenieWiadomości: {
    new<T>(type: string, eventInitDict?: (MessageEventInit<T> | polskie.We_MessageEventInit<T>)): MessageEvent<T>;
  } & typeof MessageEvent;
var PortWiadomości: typeof MessagePort;
var TypMime: typeof MimeType;
var TablicaTypówMime: typeof MimeTypeArray;
// @tłumaczy MouseEvent
var ZdarzenieMyszy: {
    new(type: string, eventInitDict?: (MouseEventInit | polskie.We_MouseEventInit)): MouseEvent;
  } & typeof MouseEvent;
var ObserwatorMutacji: typeof MutationObserver;
var RekordMutacji: typeof MutationRecord;
var MapaNazwanychWęzłów: typeof NamedNodeMap;
var AktywacjaNawigacji: typeof NavigationActivation;
var WpisHistoriiNawigacji: typeof NavigationHistoryEntry;
var MenedżerWstępnegoŁadowaniaNawigacji: typeof NavigationPreloadManager;
var Nawigator: typeof Navigator;
var LogowanieNawigatora: typeof NavigatorLogin;
var Węzeł: typeof Node;
var IteratorWęzłów: typeof NodeIterator;
var ListaWęzłów: typeof NodeList;
// @tłumaczy Notification
var Powiadomienie: {
    new(title: string, options?: (NotificationOptions | polskie.We_NotificationOptions)): Notification;
  } & typeof Notification;
// @tłumaczy OfflineAudioCompletionEvent
var ZdarzenieZakończeniaDźwiękuOffline: {
    new(type: string, eventInitDict: (OfflineAudioCompletionEventInit | polskie.We_OfflineAudioCompletionEventInit)): OfflineAudioCompletionEvent;
  } & typeof OfflineAudioCompletionEvent;
// @tłumaczy OfflineAudioContext
var KontekstDźwiękuOffline: {
    new(contextOptions: (OfflineAudioContextOptions | polskie.We_OfflineAudioContextOptions)): OfflineAudioContext;
    new(numberOfChannels: number, length: number, sampleRate: number): OfflineAudioContext;
  } & typeof OfflineAudioContext;
var PłótnoPozaEkranem: typeof OffscreenCanvas;
var KontekstRenderowaniaPłótnaPozaEkranem2D: typeof OffscreenCanvasRenderingContext2D;
// @tłumaczy OscillatorNode
var WęzełOscylatora: {
    new(context: BaseAudioContext, options?: (OscillatorOptions | polskie.We_OscillatorOptions)): OscillatorNode;
  } & typeof OscillatorNode;
var BłądNadmiernychOgraniczeń: typeof OverconstrainedError;
// @tłumaczy PageRevealEvent
var ZdarzenieOdsłonięciaStrony: {
    new(type: string, eventInitDict?: (PageRevealEventInit | polskie.We_PageRevealEventInit)): PageRevealEvent;
  } & typeof PageRevealEvent;
// @tłumaczy PageSwapEvent
var ZdarzeniePodmianyStrony: {
    new(type: string, eventInitDict?: (PageSwapEventInit | polskie.We_PageSwapEventInit)): PageSwapEvent;
  } & typeof PageSwapEvent;
// @tłumaczy PageTransitionEvent
var ZdarzeniePrzejściaStrony: {
    new(type: string, eventInitDict?: (PageTransitionEventInit | polskie.We_PageTransitionEventInit)): PageTransitionEvent;
  } & typeof PageTransitionEvent;
// @tłumaczy PannerNode
var WęzełPanoramowania: {
    new(context: BaseAudioContext, options?: (PannerOptions | polskie.We_PannerOptions)): PannerNode;
  } & typeof PannerNode;
var Ścieżka2D: typeof Path2D;
var AdresPłatności: typeof PaymentAddress;
// @tłumaczy PaymentMethodChangeEvent
var ZdarzenieZmianyMetodyPłatności: {
    new(type: string, eventInitDict?: (PaymentMethodChangeEventInit | polskie.We_PaymentMethodChangeEventInit)): PaymentMethodChangeEvent;
  } & typeof PaymentMethodChangeEvent;
// @tłumaczy PaymentRequest
var ŻądaniePłatności: {
    new(methodData: (PaymentMethodData | polskie.We_PaymentMethodData)[], details: (PaymentDetailsInit | polskie.We_PaymentDetailsInit), options?: (PaymentOptions | polskie.We_PaymentOptions)): PaymentRequest;
  } & typeof PaymentRequest;
// @tłumaczy PaymentRequestUpdateEvent
var ZdarzenieAktualizacjiŻądaniaPłatności: {
    new(type: string, eventInitDict?: (PaymentRequestUpdateEventInit | polskie.We_PaymentRequestUpdateEventInit)): PaymentRequestUpdateEvent;
  } & typeof PaymentRequestUpdateEvent;
var OdpowiedźPłatności: typeof PaymentResponse;
var Wydajność: typeof Performance;
var WpisWydajności: typeof PerformanceEntry;
var PomiarCzasuZdarzeniaWydajności: typeof PerformanceEventTiming;
// @tłumaczy PerformanceMark
var ZnacznikWydajności: {
    new(markName: string, markOptions?: (PerformanceMarkOptions | polskie.We_PerformanceMarkOptions)): PerformanceMark;
  } & typeof PerformanceMark;
var MiaraWydajności: typeof PerformanceMeasure;
var NawigacjaWydajności: typeof PerformanceNavigation;
var PomiarCzasuNawigacjiWydajności: typeof PerformanceNavigationTiming;
var ObserwatorWydajności: typeof PerformanceObserver;
var ListaWpisówObserwatoraWydajności: typeof PerformanceObserverEntryList;
var PomiarCzasuRysowaniaWydajności: typeof PerformancePaintTiming;
var PomiarCzasuZasobuWydajności: typeof PerformanceResourceTiming;
var PomiarCzasuSerweraWydajności: typeof PerformanceServerTiming;
var PomiarCzasuWydajności: typeof PerformanceTiming;
// @tłumaczy PeriodicWave
var FalaOkresowa: {
    new(context: BaseAudioContext, options?: (PeriodicWaveOptions | polskie.We_PeriodicWaveOptions)): PeriodicWave;
  } & typeof PeriodicWave;
var StatusUprawnienia: typeof PermissionStatus;
var Uprawnienia: typeof Permissions;
// @tłumaczy PictureInPictureEvent
var ZdarzenieObrazuWObrazie: {
    new(type: string, eventInitDict: (PictureInPictureEventInit | polskie.We_PictureInPictureEventInit)): PictureInPictureEvent;
  } & typeof PictureInPictureEvent;
var OknoObrazuWObrazie: typeof PictureInPictureWindow;
var Wtyczka: typeof Plugin;
var TablicaWtyczek: typeof PluginArray;
// @tłumaczy PointerEvent
var ZdarzenieWskaźnika: {
    new(type: string, eventInitDict?: (PointerEventInit | polskie.We_PointerEventInit)): PointerEvent;
  } & typeof PointerEvent;
// @tłumaczy PopStateEvent
var ZdarzenieZmianyStanuHistorii: {
    new(type: string, eventInitDict?: (PopStateEventInit | polskie.We_PopStateEventInit)): PopStateEvent;
  } & typeof PopStateEvent;
var InstrukcjaPrzetwarzania: typeof ProcessingInstruction;
// @tłumaczy ProgressEvent
var ZdarzeniePostępu: {
    new(type: string, eventInitDict?: (ProgressEventInit | polskie.We_ProgressEventInit)): ProgressEvent;
  } & typeof ProgressEvent;
// @tłumaczy PromiseRejectionEvent
var ZdarzenieOdrzuceniaObietnicy: {
    new(type: string, eventInitDict: (PromiseRejectionEventInit | polskie.We_PromiseRejectionEventInit)): PromiseRejectionEvent;
  } & typeof PromiseRejectionEvent;
// @tłumaczy PublicKeyCredential
var PoświadczenieKluczaPublicznego: {
    parseCreationOptionsFromJSON(options: PublicKeyCredentialCreationOptionsJSON): (PublicKeyCredentialCreationOptions & polskie.Wy_PublicKeyCredentialCreationOptions);
    parseRequestOptionsFromJSON(options: PublicKeyCredentialRequestOptionsJSON): (PublicKeyCredentialRequestOptions & polskie.Wy_PublicKeyCredentialRequestOptions);
  } & typeof PublicKeyCredential;
var MenedżerPowiadomieńPush: typeof PushManager;
var SubskrypcjaPush: typeof PushSubscription;
var OpcjeSubskrypcjiPush: typeof PushSubscriptionOptions;
var CertyfikatRTC: typeof RTCCertificate;
var NadawcaDTMFRTC: typeof RTCDTMFSender;
// @tłumaczy RTCDTMFToneChangeEvent
var ZdarzenieZmianyTonuDTMFRTC: {
    new(type: string, eventInitDict?: (RTCDTMFToneChangeEventInit | polskie.We_RTCDTMFToneChangeEventInit)): RTCDTMFToneChangeEvent;
  } & typeof RTCDTMFToneChangeEvent;
var KanałDanychRTC: typeof RTCDataChannel;
// @tłumaczy RTCDataChannelEvent
var ZdarzenieKanałuDanychRTC: {
    new(type: string, eventInitDict: (RTCDataChannelEventInit | polskie.We_RTCDataChannelEventInit)): RTCDataChannelEvent;
  } & typeof RTCDataChannelEvent;
var TransportDtlsRTC: typeof RTCDtlsTransport;
var ZakodowanaRamkaDźwiękuRTC: typeof RTCEncodedAudioFrame;
var ZakodowanaRamkaWideoRTC: typeof RTCEncodedVideoFrame;
// @tłumaczy RTCError
var BłądRTC: {
    new(init: (RTCErrorInit | polskie.We_RTCErrorInit), message?: string): RTCError;
  } & typeof RTCError;
// @tłumaczy RTCErrorEvent
var ZdarzenieBłęduRTC: {
    new(type: string, eventInitDict: (RTCErrorEventInit | polskie.We_RTCErrorEventInit)): RTCErrorEvent;
  } & typeof RTCErrorEvent;
// @tłumaczy RTCIceCandidate
var KandydatIceRTC: {
    new(candidateInitDict?: (RTCLocalIceCandidateInit | polskie.We_RTCLocalIceCandidateInit)): RTCIceCandidate;
  } & typeof RTCIceCandidate;
var TransportIceRTC: typeof RTCIceTransport;
// @tłumaczy RTCPeerConnection
var PołączenieRównorzędneRTC: {
    new(configuration?: (RTCConfiguration | polskie.We_RTCConfiguration)): RTCPeerConnection;
    generateCertificate(keygenAlgorithm: (AlgorithmIdentifier | polskie.We_Algorithm)): Promise<RTCCertificate>;
  } & typeof RTCPeerConnection;
// @tłumaczy RTCPeerConnectionIceErrorEvent
var ZdarzenieBłęduIcePołączeniaRównorzędnegoRTC: {
    new(type: string, eventInitDict: (RTCPeerConnectionIceErrorEventInit | polskie.We_RTCPeerConnectionIceErrorEventInit)): RTCPeerConnectionIceErrorEvent;
  } & typeof RTCPeerConnectionIceErrorEvent;
// @tłumaczy RTCPeerConnectionIceEvent
var ZdarzenieIcePołączeniaRównorzędnegoRTC: {
    new(type: string, eventInitDict?: (RTCPeerConnectionIceEventInit | polskie.We_RTCPeerConnectionIceEventInit)): RTCPeerConnectionIceEvent;
  } & typeof RTCPeerConnectionIceEvent;
// @tłumaczy RTCRtpReceiver
var OdbiornikRtpRTC: {
    getCapabilities(kind: string): (RTCRtpCapabilities & polskie.Wy_RTCRtpCapabilities) | null;
  } & typeof RTCRtpReceiver;
var SkryptowePrzekształcenieRtpRTC: typeof RTCRtpScriptTransform;
// @tłumaczy RTCRtpSender
var NadawcaRtpRTC: {
    getCapabilities(kind: string): (RTCRtpCapabilities & polskie.Wy_RTCRtpCapabilities) | null;
  } & typeof RTCRtpSender;
var NadajnikOdbiornikRtpRTC: typeof RTCRtpTransceiver;
var TransportSctpRTC: typeof RTCSctpTransport;
// @tłumaczy RTCSessionDescription
var OpisSesjiRTC: {
    new(descriptionInitDict: (RTCSessionDescriptionInit | polskie.We_RTCSessionDescriptionInit)): RTCSessionDescription;
  } & typeof RTCSessionDescription;
var RaportStatystykRTC: typeof RTCStatsReport;
// @tłumaczy RTCTrackEvent
var ZdarzenieŚcieżkiRTC: {
    new(type: string, eventInitDict: (RTCTrackEventInit | polskie.We_RTCTrackEventInit)): RTCTrackEvent;
  } & typeof RTCTrackEvent;
var ListaWęzłówRadiowych: typeof RadioNodeList;
var Zakres: typeof Range;
var KontrolerCzytelnegoStrumieniaBajtów: typeof ReadableByteStreamController;
// @tłumaczy ReadableStream
var CzytelnyStrumień: {
    new(underlyingSource: (UnderlyingByteSource | polskie.We_UnderlyingByteSource), strategy?: { highWaterMark?: number }): ReadableStream<Uint8Array<ArrayBuffer>>;
    new<R = any>(underlyingSource: (UnderlyingDefaultSource<R> | polskie.We_UnderlyingDefaultSource<R>), strategy?: QueuingStrategy<R>): ReadableStream<R>;
    new<R = any>(underlyingSource?: (UnderlyingSource<R> | polskie.We_UnderlyingSource<R>), strategy?: QueuingStrategy<R>): ReadableStream<R>;
  } & typeof ReadableStream;
var CzytnikBYOBCzytelnegoStrumienia: typeof ReadableStreamBYOBReader;
var ŻądanieBYOBCzytelnegoStrumienia: typeof ReadableStreamBYOBRequest;
var DomyślnyKontrolerCzytelnegoStrumienia: typeof ReadableStreamDefaultController;
var DomyślnyCzytnikCzytelnegoStrumienia: typeof ReadableStreamDefaultReader;
var OdtwarzanieZdalne: typeof RemotePlayback;
var Raport: typeof Report;
var TreśćRaportu: typeof ReportBody;
// @tłumaczy ReportingObserver
var ObserwatorRaportowania: {
    new(callback: ReportingObserverCallback, options?: (ReportingObserverOptions | polskie.We_ReportingObserverOptions)): ReportingObserver;
  } & typeof ReportingObserver;
// @tłumaczy Request
var ŻądanieHttp: {
    new(input: RequestInfo | URL, init?: (RequestInit | polskie.We_RequestInit)): Request;
  } & typeof Request;
var ObserwatorRozmiaru: typeof ResizeObserver;
var WpisObserwatoraRozmiaru: typeof ResizeObserverEntry;
var RozmiarObserwatoraRozmiaru: typeof ResizeObserverSize;
// @tłumaczy Response
var OdpowiedźHttp: {
    new(body?: BodyInit | null, init?: (ResponseInit | polskie.We_ResponseInit)): Response;
    json(data: any, init?: (ResponseInit | polskie.We_ResponseInit)): Response;
  } & typeof Response;
var ElementKotwicySVG: typeof SVGAElement;
var KątSVG: typeof SVGAngle;
var ElementAnimowaniaSVG: typeof SVGAnimateElement;
var ElementAnimowaniaRuchuSVG: typeof SVGAnimateMotionElement;
var ElementAnimowaniaPrzekształceniaSVG: typeof SVGAnimateTransformElement;
var AnimowanyKątSVG: typeof SVGAnimatedAngle;
var AnimowanaWartośćLogicznaSVG: typeof SVGAnimatedBoolean;
var AnimowaneWyliczenieSVG: typeof SVGAnimatedEnumeration;
var AnimowanaLiczbaCałkowitaSVG: typeof SVGAnimatedInteger;
var AnimowanaDługośćSVG: typeof SVGAnimatedLength;
var AnimowanaListaDługościSVG: typeof SVGAnimatedLengthList;
var AnimowanaLiczbaSVG: typeof SVGAnimatedNumber;
var AnimowanaListaLiczbSVG: typeof SVGAnimatedNumberList;
var AnimowaneZachowanieProporcjiSVG: typeof SVGAnimatedPreserveAspectRatio;
var AnimowanyProstokątSVG: typeof SVGAnimatedRect;
var AnimowanyCiągSVG: typeof SVGAnimatedString;
var AnimowanaListaPrzekształceńSVG: typeof SVGAnimatedTransformList;
var ElementAnimacjiSVG: typeof SVGAnimationElement;
var ElementKołaSVG: typeof SVGCircleElement;
var ElementŚcieżkiPrzycinaniaSVG: typeof SVGClipPathElement;
var ElementFunkcjiPrzenoszeniaSkładowychSVG: typeof SVGComponentTransferFunctionElement;
var ElementDefinicjiSVG: typeof SVGDefsElement;
var ElementOpisuSVG: typeof SVGDescElement;
var ElementSVG: typeof SVGElement;
var ElementElipsySVG: typeof SVGEllipseElement;
var ElementMieszaniaFiltruSVG: typeof SVGFEBlendElement;
var ElementMacierzyKolorówFiltruSVG: typeof SVGFEColorMatrixElement;
var ElementPrzenoszeniaSkładowychFiltruSVG: typeof SVGFEComponentTransferElement;
var ElementKompozycjiFiltruSVG: typeof SVGFECompositeElement;
var ElementMacierzySplotuFiltruSVG: typeof SVGFEConvolveMatrixElement;
var ElementOświetleniaRozproszonegoFiltruSVG: typeof SVGFEDiffuseLightingElement;
var ElementMapyPrzemieszczeńFiltruSVG: typeof SVGFEDisplacementMapElement;
var ElementOdległegoŚwiatłaFiltruSVG: typeof SVGFEDistantLightElement;
var ElementRzucanegoCieniaFiltruSVG: typeof SVGFEDropShadowElement;
var ElementZalaniaFiltruSVG: typeof SVGFEFloodElement;
var ElementFunkcjiAFiltruSVG: typeof SVGFEFuncAElement;
var ElementFunkcjiBFiltruSVG: typeof SVGFEFuncBElement;
var ElementFunkcjiGFiltruSVG: typeof SVGFEFuncGElement;
var ElementFunkcjiRFiltruSVG: typeof SVGFEFuncRElement;
var ElementRozmyciaGaussaFiltruSVG: typeof SVGFEGaussianBlurElement;
var ElementObrazuFiltruSVG: typeof SVGFEImageElement;
var ElementScalaniaFiltruSVG: typeof SVGFEMergeElement;
var ElementWęzłaScalaniaFiltruSVG: typeof SVGFEMergeNodeElement;
var ElementMorfologiiFiltruSVG: typeof SVGFEMorphologyElement;
var ElementPrzesunięciaFiltruSVG: typeof SVGFEOffsetElement;
var ElementŚwiatłaPunktowegoFiltruSVG: typeof SVGFEPointLightElement;
var ElementOświetleniaZwierciadlanegoFiltruSVG: typeof SVGFESpecularLightingElement;
var ElementReflektoraFiltruSVG: typeof SVGFESpotLightElement;
var ElementKafelkowaniaFiltruSVG: typeof SVGFETileElement;
var ElementTurbulencjiFiltruSVG: typeof SVGFETurbulenceElement;
var ElementFiltruSVG: typeof SVGFilterElement;
var ElementObcegoObiektuSVG: typeof SVGForeignObjectElement;
var ElementGrupySVG: typeof SVGGElement;
var ElementGeometriiSVG: typeof SVGGeometryElement;
var ElementGradientuSVG: typeof SVGGradientElement;
var ElementGraficznySVG: typeof SVGGraphicsElement;
var ElementObrazuSVG: typeof SVGImageElement;
var DługośćSVG: typeof SVGLength;
var ListaDługościSVG: typeof SVGLengthList;
var ElementLiniiSVG: typeof SVGLineElement;
var ElementGradientuLiniowegoSVG: typeof SVGLinearGradientElement;
var ElementŚcieżkiRuchuSVG: typeof SVGMPathElement;
var ElementZnacznikaSVG: typeof SVGMarkerElement;
var ElementMaskiSVG: typeof SVGMaskElement;
var ElementMetadanychSVG: typeof SVGMetadataElement;
var LiczbaSVG: typeof SVGNumber;
var ListaLiczbSVG: typeof SVGNumberList;
var ElementŚcieżkiSVG: typeof SVGPathElement;
var ElementWzoruSVG: typeof SVGPatternElement;
var ListaPunktówSVG: typeof SVGPointList;
var ElementWielokątaSVG: typeof SVGPolygonElement;
var ElementŁamanejSVG: typeof SVGPolylineElement;
var ZachowanieProporcjiSVG: typeof SVGPreserveAspectRatio;
var ElementGradientuPromienistegoSVG: typeof SVGRadialGradientElement;
var ElementProstokątaSVG: typeof SVGRectElement;
var ElementGłównySVG: typeof SVGSVGElement;
var ElementSkryptuSVG: typeof SVGScriptElement;
var ElementUstawianiaSVG: typeof SVGSetElement;
var ElementPunktuGradientuSVG: typeof SVGStopElement;
var ListaCiągówSVG: typeof SVGStringList;
var ElementStyluSVG: typeof SVGStyleElement;
var ElementPrzełącznikaSVG: typeof SVGSwitchElement;
var ElementSymboluSVG: typeof SVGSymbolElement;
var ElementFragmentuTekstuSVG: typeof SVGTSpanElement;
var ElementTreściTekstowejSVG: typeof SVGTextContentElement;
var ElementTekstuSVG: typeof SVGTextElement;
var ElementTekstuNaŚcieżceSVG: typeof SVGTextPathElement;
var ElementPozycjonowaniaTekstuSVG: typeof SVGTextPositioningElement;
var ElementTytułuSVG: typeof SVGTitleElement;
var PrzekształcenieSVG: typeof SVGTransform;
var ListaPrzekształceńSVG: typeof SVGTransformList;
var TypyJednostekSVG: typeof SVGUnitTypes;
var ElementUżyciaSVG: typeof SVGUseElement;
var ElementWidokuSVG: typeof SVGViewElement;
var Ekran: typeof Screen;
var OrientacjaEkranu: typeof ScreenOrientation;
var WęzełProcesoraSkryptowego: typeof ScriptProcessorNode;
// @tłumaczy SecurityPolicyViolationEvent
var ZdarzenieNaruszeniaPolitykiBezpieczeństwa: {
    new(type: string, eventInitDict?: (SecurityPolicyViolationEventInit | polskie.We_SecurityPolicyViolationEventInit)): SecurityPolicyViolationEvent;
  } & typeof SecurityPolicyViolationEvent;
var Zaznaczenie: typeof Selection;
var RobotnikUsługowy: typeof ServiceWorker;
var KontenerRobotnikówUsługowych: typeof ServiceWorkerContainer;
var RejestracjaRobotnikaUsługowego: typeof ServiceWorkerRegistration;
var KorzeńCienia: typeof ShadowRoot;
// @tłumaczy SharedWorker
var WspółdzielonyRobotnik: {
    new(scriptURL: string | URL, options?: string | (WorkerOptions | polskie.We_WorkerOptions)): SharedWorker;
  } & typeof SharedWorker;
var BuforŹródłowy: typeof SourceBuffer;
var ListaBuforówŹródłowych: typeof SourceBufferList;
var AlternatywaRozpoznawaniaMowy: typeof SpeechRecognitionAlternative;
var WynikRozpoznawaniaMowy: typeof SpeechRecognitionResult;
var ListaWynikówRozpoznawaniaMowy: typeof SpeechRecognitionResultList;
var SyntezaMowy: typeof SpeechSynthesis;
// @tłumaczy SpeechSynthesisErrorEvent
var ZdarzenieBłęduSyntezyMowy: {
    new(type: string, eventInitDict: (SpeechSynthesisErrorEventInit | polskie.We_SpeechSynthesisErrorEventInit)): SpeechSynthesisErrorEvent;
  } & typeof SpeechSynthesisErrorEvent;
// @tłumaczy SpeechSynthesisEvent
var ZdarzenieSyntezyMowy: {
    new(type: string, eventInitDict: (SpeechSynthesisEventInit | polskie.We_SpeechSynthesisEventInit)): SpeechSynthesisEvent;
  } & typeof SpeechSynthesisEvent;
var WypowiedźSyntezyMowy: typeof SpeechSynthesisUtterance;
var GłosSyntezyMowy: typeof SpeechSynthesisVoice;
// @tłumaczy StaticRange
var ZakresStatyczny: {
    new(init: (StaticRangeInit | polskie.We_StaticRangeInit)): StaticRange;
  } & typeof StaticRange;
// @tłumaczy StereoPannerNode
var WęzełPanoramowaniaStereo: {
    new(context: BaseAudioContext, options?: (StereoPannerOptions | polskie.We_StereoPannerOptions)): StereoPannerNode;
  } & typeof StereoPannerNode;
var Magazyn: typeof Storage;
// @tłumaczy StorageEvent
var ZdarzenieMagazynu: {
    new(type: string, eventInitDict?: (StorageEventInit | polskie.We_StorageEventInit)): StorageEvent;
  } & typeof StorageEvent;
var MenedżerMagazynu: typeof StorageManager;
var MapaWłaściwościStylu: typeof StylePropertyMap;
var MapaWłaściwościStyluTylkoDoOdczytu: typeof StylePropertyMapReadOnly;
var ArkuszStylów: typeof StyleSheet;
var ListaArkuszyStylów: typeof StyleSheetList;
// @tłumaczy SubmitEvent
var ZdarzenieWysłania: {
    new(type: string, eventInitDict?: (SubmitEventInit | polskie.We_SubmitEventInit)): SubmitEvent;
  } & typeof SubmitEvent;
var NiskopoziomowaKryptografia: typeof SubtleCrypto;
var WęzełTekstowy: typeof Text;
// @tłumaczy TextDecoder
var DekoderTekstu: {
    new(label?: string, options?: (TextDecoderOptions | polskie.We_TextDecoderOptions)): TextDecoder;
  } & typeof TextDecoder;
// @tłumaczy TextDecoderStream
var StrumieńDekoderaTekstu: {
    new(label?: string, options?: (TextDecoderOptions | polskie.We_TextDecoderOptions)): TextDecoderStream;
  } & typeof TextDecoderStream;
var KoderTekstu: typeof TextEncoder;
var StrumieńKoderaTekstu: typeof TextEncoderStream;
var ZdarzenieTekstowe: typeof TextEvent;
var MetrykiTekstu: typeof TextMetrics;
var ŚcieżkaNapisów: typeof TextTrack;
var NapisŚcieżkiNapisów: typeof TextTrackCue;
var ListaNapisówŚcieżkiNapisów: typeof TextTrackCueList;
var ListaŚcieżekNapisów: typeof TextTrackList;
var ZakresyCzasu: typeof TimeRanges;
// @tłumaczy ToggleEvent
var ZdarzeniePrzełączenia: {
    new(type: string, eventInitDict?: (ToggleEventInit | polskie.We_ToggleEventInit)): ToggleEvent;
  } & typeof ToggleEvent;
// @tłumaczy Touch
var Dotyk: {
    new(touchInitDict: (TouchInit | polskie.We_TouchInit)): Touch;
  } & typeof Touch;
// @tłumaczy TouchEvent
var ZdarzenieDotyku: {
    new(type: string, eventInitDict?: (TouchEventInit | polskie.We_TouchEventInit)): TouchEvent;
  } & typeof TouchEvent;
var ListaDotyków: typeof TouchList;
// @tłumaczy TrackEvent
var ZdarzenieŚcieżki: {
    new(type: string, eventInitDict?: (TrackEventInit | polskie.We_TrackEventInit)): TrackEvent;
  } & typeof TrackEvent;
// @tłumaczy TransformStream
var StrumieńPrzekształcający: {
    new<I = any, O = any>(transformer?: (Transformer<I, O> | polskie.We_Transformer<I, O>), writableStrategy?: QueuingStrategy<I>, readableStrategy?: QueuingStrategy<O>): TransformStream<I, O>;
  } & typeof TransformStream;
var DomyślnyKontrolerStrumieniaPrzekształcającego: typeof TransformStreamDefaultController;
// @tłumaczy TransitionEvent
var ZdarzeniePrzejścia: {
    new(type: string, transitionEventInitDict?: (TransitionEventInit | polskie.We_TransitionEventInit)): TransitionEvent;
  } & typeof TransitionEvent;
var WędrowiecDrzewa: typeof TreeWalker;
// @tłumaczy UIEvent
var ZdarzenieUI: {
    new(type: string, eventInitDict?: (UIEventInit | polskie.We_UIEventInit)): UIEvent;
  } & typeof UIEvent;
var adresUrlWebKit: typeof webkitURL;
var AktywacjaUżytkownika: typeof UserActivation;
var NapisVTT: typeof VTTCue;
var RegionVTT: typeof VTTRegion;
var StanPoprawności: typeof ValidityState;
// @tłumaczy VideoColorSpace
var PrzestrzeńBarwWideo: {
    new(init?: (VideoColorSpaceInit | polskie.We_VideoColorSpaceInit)): VideoColorSpace;
  } & typeof VideoColorSpace;
// @tłumaczy VideoDecoder
var DekoderWideo: {
    new(init: (VideoDecoderInit | polskie.We_VideoDecoderInit)): VideoDecoder;
    isConfigSupported(config: (VideoDecoderConfig | polskie.We_VideoDecoderConfig)): Promise<(VideoDecoderSupport & polskie.Wy_VideoDecoderSupport)>;
  } & typeof VideoDecoder;
// @tłumaczy VideoEncoder
var KoderWideo: {
    new(init: (VideoEncoderInit | polskie.We_VideoEncoderInit)): VideoEncoder;
    isConfigSupported(config: (VideoEncoderConfig | polskie.We_VideoEncoderConfig)): Promise<(VideoEncoderSupport & polskie.Wy_VideoEncoderSupport)>;
  } & typeof VideoEncoder;
// @tłumaczy VideoFrame
var KlatkaWideo: {
    new(image: CanvasImageSource, init?: (VideoFrameInit | polskie.We_VideoFrameInit)): VideoFrame;
    new(data: AllowSharedBufferSource, init: (VideoFrameBufferInit | polskie.We_VideoFrameBufferInit)): VideoFrame;
  } & typeof VideoFrame;
var JakośćOdtwarzaniaWideo: typeof VideoPlaybackQuality;
var PrzejścieWidoku: typeof ViewTransition;
var ZbiórTypówPrzejściaWidoku: typeof ViewTransitionTypeSet;
var WidocznyObszar: typeof VisualViewport;
var BlokadaWygaszania: typeof WakeLock;
var StrażnikBlokadyWygaszania: typeof WakeLockSentinel;
// @tłumaczy WaveShaperNode
var WęzełKształtowaniaFali: {
    new(context: BaseAudioContext, options?: (WaveShaperOptions | polskie.We_WaveShaperOptions)): WaveShaperNode;
  } & typeof WaveShaperNode;
var KontekstRenderowaniaWebGL2: typeof WebGL2RenderingContext;
var InformacjeOAktywnejZmiennejWebGL: typeof WebGLActiveInfo;
var BuforWebGL: typeof WebGLBuffer;
// @tłumaczy WebGLContextEvent
var ZdarzenieKontekstuWebGL: {
    new(type: string, eventInit?: (WebGLContextEventInit | polskie.We_WebGLContextEventInit)): WebGLContextEvent;
  } & typeof WebGLContextEvent;
var BuforRamkiWebGL: typeof WebGLFramebuffer;
var ProgramWebGL: typeof WebGLProgram;
var ZapytanieWebGL: typeof WebGLQuery;
var BuforRenderowaniaWebGL: typeof WebGLRenderbuffer;
var KontekstRenderowaniaWebGL: typeof WebGLRenderingContext;
var PróbnikWebGL: typeof WebGLSampler;
var ShaderWebGL: typeof WebGLShader;
var FormatPrecyzjiShaderaWebGL: typeof WebGLShaderPrecisionFormat;
var SynchronizacjaWebGL: typeof WebGLSync;
var TeksturaWebGL: typeof WebGLTexture;
var SprzężeniePrzekształceniaWebGL: typeof WebGLTransformFeedback;
var PołożenieZmiennejJednorodnejWebGL: typeof WebGLUniformLocation;
var ObiektTablicyWierzchołkówWebGL: typeof WebGLVertexArrayObject;
// @tłumaczy WebSocket
var GniazdoSieciowe: {
    new(url: string | URL, protocols?: string | string[]): WebSocket;
  } & typeof WebSocket;
// @tłumaczy WebTransport
var TransportSieciowy: {
    new(url: string | URL, options?: (WebTransportOptions | polskie.We_WebTransportOptions)): WebTransport;
  } & typeof WebTransport;
var DwukierunkowyStrumieńTransportuSieciowego: typeof WebTransportBidirectionalStream;
var DupleksowyStrumieńDatagramówTransportuSieciowego: typeof WebTransportDatagramDuplexStream;
// @tłumaczy WebTransportError
var BłądTransportuSieciowego: {
    new(message?: string, options?: (WebTransportErrorOptions | polskie.We_WebTransportErrorOptions)): WebTransportError;
  } & typeof WebTransportError;
// @tłumaczy WheelEvent
var ZdarzenieKółka: {
    new(type: string, eventInitDict?: (WheelEventInit | polskie.We_WheelEventInit)): WheelEvent;
  } & typeof WheelEvent;
var Okno: typeof Window;
// @tłumaczy Worker
var Robotnik: {
    new(scriptURL: string | URL, options?: (WorkerOptions | polskie.We_WorkerOptions)): Worker;
  } & typeof Worker;
var MiniRobotnik: typeof Worklet;
// @tłumaczy WritableStream
var ZapisywalnyStrumień: {
    new<W = any>(underlyingSink?: (UnderlyingSink<W> | polskie.We_UnderlyingSink<W>), strategy?: QueuingStrategy<W>): WritableStream<W>;
  } & typeof WritableStream;
var DomyślnyKontrolerZapisywalnegoStrumienia: typeof WritableStreamDefaultController;
var DomyślnyPisarzZapisywalnegoStrumienia: typeof WritableStreamDefaultWriter;
var DokumentXML: typeof XMLDocument;
var ŻądanieXMLHttp: typeof XMLHttpRequest;
var CelZdarzeńŻądaniaXMLHttp: typeof XMLHttpRequestEventTarget;
var WysyłanieŻądaniaXMLHttp: typeof XMLHttpRequestUpload;
var SerializatorXML: typeof XMLSerializer;
var EwaluatorXPath: typeof XPathEvaluator;
var WyrażenieXPath: typeof XPathExpression;
var WynikXPath: typeof XPathResult;
var ProcesorXSLT: typeof XSLTProcessor;
var Dźwięk: typeof Audio;
var Obraz: typeof Image;
var Opcja: typeof Option;
var informacjeOKliencie: typeof clientInformation;
var zamknięte: typeof closed;
var magazynCiasteczek: typeof cookieStore;
var własneElementy: typeof customElements;
var proporcjaPikseliUrządzenia: typeof devicePixelRatio;
var zdarzenie: typeof event;
var zewnętrzne: typeof external;
var elementRamki: typeof frameElement;
var ramki: typeof frames;
var historia: typeof history;
var wysokośćOkna: typeof innerHeight;
var szerokośćOkna: typeof innerWidth;
var rozmiar: typeof length;
var lokalizacja: typeof location;
var pasekAdresu: typeof locationbar;
var pasekMenu: typeof menubar;
var nazwa: typeof name;
var nawigator: typeof navigator;
var gdyRuchUrządzenia: typeof ondevicemotion;
var gdyOrientacjaUrządzenia: typeof ondeviceorientation;
var gdyBezwzględnaOrientacjaUrządzenia: typeof ondeviceorientationabsolute;
var gdyZmienionoOrientację: typeof onorientationchange;
var oknoOtwierające: typeof opener;
var orientacja: typeof orientation;
var klasterAgentówPochodzenia: typeof originAgentCluster;
var zewnętrznaWysokośćOkna: typeof outerHeight;
var zewnętrznaSzerokośćOkna: typeof outerWidth;
var przesunięcieStronyX: typeof pageXOffset;
var przesunięcieStronyY: typeof pageYOffset;
var oknoNadrzędne: typeof parent;
var pasekOsobisty: typeof personalbar;
var ekran: typeof screen;
var lewaKrawędźOknaNaEkranie: typeof screenLeft;
var górnaKrawędźOknaNaEkranie: typeof screenTop;
var pozycjaNaEkranieX: typeof screenX;
var pozycjaNaEkranieY: typeof screenY;
var przewinięcieX: typeof scrollX;
var przewinięcieY: typeof scrollY;
var paskiPrzewijania: typeof scrollbars;
var siebie: typeof self;
var syntezaMowy: typeof speechSynthesis;
var pasekStanu: typeof statusbar;
var pasekNarzędzi: typeof toolbar;
var oknoNajwyższe: typeof top;
var widocznyObszar: typeof visualViewport;
var powiadom: typeof alert;
var usuńFokus: typeof blur;
var anulujWBezczynności: typeof cancelIdleCallback;
var przechwytujZdarzenia: typeof captureEvents;
var zamknij: typeof close;
var potwierdź: typeof confirm;
var ustawFokus: typeof focus;
var obliczStyl: typeof getComputedStyle;
var pobierzZaznaczenie: typeof getSelection;
var dopasujMedia: typeof matchMedia;
var przesuńO: typeof moveBy;
var przesuńDo: typeof moveTo;
var otwórz: typeof open;
// @tłumaczy postMessage
var wyślijWiadomość: {
    (message: any, targetOrigin: string, transfer?: Transferable[]): void;
    (message: any, options?: (WindowPostMessageOptions | polskie.We_WindowPostMessageOptions)): void;
  } & typeof postMessage;
var drukuj: typeof print;
var zapytaj: typeof prompt;
var zwolnijZdarzenia: typeof releaseEvents;
// @tłumaczy requestIdleCallback
var zaplanujWBezczynności: {
    (callback: IdleRequestCallback, options?: (IdleRequestOptions | polskie.We_IdleRequestOptions)): number;
  } & typeof requestIdleCallback;
var zmieńRozmiarO: typeof resizeBy;
var zmieńRozmiarDo: typeof resizeTo;
// @tłumaczy scroll
var przewiń: {
    (options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;
    (x: number, y: number): void;
  } & typeof scroll;
// @tłumaczy scrollBy
var przewińO: {
    (options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;
    (x: number, y: number): void;
  } & typeof scrollBy;
// @tłumaczy scrollTo
var przewińDo: {
    (options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;
    (x: number, y: number): void;
  } & typeof scrollTo;
var zatrzymaj: typeof stop;
var naCiąg: typeof toString;
var wyślijZdarzenie: typeof dispatchEvent;
var anulujKlatkę: typeof cancelAnimationFrame;
var następnaKlatka: typeof requestAnimationFrame;
var gdyPrzerwano: typeof onabort;
var gdyAnulowanoAnimację: typeof onanimationcancel;
var gdyZakończonoAnimację: typeof onanimationend;
var gdyPowtórzonoAnimację: typeof onanimationiteration;
var gdyRozpoczętoAnimację: typeof onanimationstart;
var gdyKliknięcieDodatkowe: typeof onauxclick;
var gdyPrzedWpisaniem: typeof onbeforeinput;
var gdyPrzedDopasowaniem: typeof onbeforematch;
var gdyPrzedPrzełączeniem: typeof onbeforetoggle;
var gdyUtraconoFokus: typeof onblur;
var gdyAnulowano: typeof oncancel;
var gdyMożnaOdtwarzać: typeof oncanplay;
var gdyMożnaOdtworzyćDoKońca: typeof oncanplaythrough;
var gdyZmieniono: typeof onchange;
var gdyKliknięto: typeof onclick;
var gdyZamknięto: typeof onclose;
var gdyUtraconoKontekst: typeof oncontextlost;
var gdyOtwartoMenuKontekstowe: typeof oncontextmenu;
var gdyPrzywróconoKontekst: typeof oncontextrestored;
var gdySkopiowano: typeof oncopy;
var gdyZmienionoNapisy: typeof oncuechange;
var gdyWycięto: typeof oncut;
var gdyKliknięcieDwukrotne: typeof ondblclick;
var gdyPrzeciągano: typeof ondrag;
var gdyZakończonoPrzeciąganie: typeof ondragend;
var gdyPrzeciągniętoNad: typeof ondragenter;
var gdyPrzeciągniętoPoza: typeof ondragleave;
var gdyPrzeciąganoNad: typeof ondragover;
var gdyRozpoczętoPrzeciąganie: typeof ondragstart;
var gdyUpuszczono: typeof ondrop;
var gdyZmienionoCzasTrwania: typeof ondurationchange;
var gdyOpróżniono: typeof onemptied;
var gdyZakończono: typeof onended;
var gdyBłąd: typeof onerror;
var gdyOtrzymanoFokus: typeof onfocus;
var gdyDaneFormularza: typeof onformdata;
var gdyPrzechwyconoWskaźnik: typeof ongotpointercapture;
var gdyWpisano: typeof oninput;
var gdyNiepoprawne: typeof oninvalid;
var gdyWciśniętoKlawisz: typeof onkeydown;
var gdyNaciśniętoKlawisz: typeof onkeypress;
var gdyZwolnionoKlawisz: typeof onkeyup;
var gdyZaładowano: typeof onload;
var gdyZaładowanoDane: typeof onloadeddata;
var gdyZaładowanoMetadane: typeof onloadedmetadata;
var gdyRozpoczętoŁadowanie: typeof onloadstart;
var gdyUtraconoPrzechwycenieWskaźnika: typeof onlostpointercapture;
var gdyWciśniętoMysz: typeof onmousedown;
var gdyWszedłKursor: typeof onmouseenter;
var gdyWyszedłKursor: typeof onmouseleave;
var gdyPoruszonoMysz: typeof onmousemove;
var gdyZjechano: typeof onmouseout;
var gdyNajechano: typeof onmouseover;
var gdyPuszczonoMysz: typeof onmouseup;
var gdyWklejono: typeof onpaste;
var gdyWstrzymano: typeof onpause;
var gdyUruchomionoOdtwarzanie: typeof onplay;
var gdyTrwaOdtwarzanie: typeof onplaying;
var gdyAnulowanoWskaźnik: typeof onpointercancel;
var gdyWciśniętoWskaźnik: typeof onpointerdown;
var gdyWszedłWskaźnik: typeof onpointerenter;
var gdyWyszedłWskaźnik: typeof onpointerleave;
var gdyPoruszonoWskaźnik: typeof onpointermove;
var gdyZjechałWskaźnik: typeof onpointerout;
var gdyNajechałWskaźnik: typeof onpointerover;
var gdySurowaAktualizacjaWskaźnika: typeof onpointerrawupdate;
var gdyPuszczonoWskaźnik: typeof onpointerup;
var gdyPostęp: typeof onprogress;
var gdyZmienionoTempo: typeof onratechange;
var gdyZresetowano: typeof onreset;
var gdyZmienionoRozmiar: typeof onresize;
var gdyPrzewinięto: typeof onscroll;
var gdyZakończonoPrzewijanie: typeof onscrollend;
var gdyNaruszonoPolitykęBezpieczeństwa: typeof onsecuritypolicyviolation;
var gdyPrzeszukano: typeof onseeked;
var gdyPrzeszukiwanie: typeof onseeking;
var gdyZaznaczono: typeof onselect;
var gdyZmienionoZaznaczenie: typeof onselectionchange;
var gdyRozpoczętoZaznaczanie: typeof onselectstart;
var gdyZmienionoSzczelinę: typeof onslotchange;
var gdyUtknięto: typeof onstalled;
var gdyWysłano: typeof onsubmit;
var gdyZawieszono: typeof onsuspend;
var gdyZmienionoCzas: typeof ontimeupdate;
var gdyPrzełączono: typeof ontoggle;
var gdyAnulowanoDotyk: typeof ontouchcancel;
var gdyZakończonoDotyk: typeof ontouchend;
var gdyPrzesuniętoDotyk: typeof ontouchmove;
var gdyDotknięto: typeof ontouchstart;
var gdyAnulowanoPrzejście: typeof ontransitioncancel;
var gdyZakończonoPrzejście: typeof ontransitionend;
var gdyUruchomionoPrzejście: typeof ontransitionrun;
var gdyRozpoczętoPrzejście: typeof ontransitionstart;
var gdyZmienionoGłośność: typeof onvolumechange;
var gdyOczekiwanie: typeof onwaiting;
var gdyZakończonoAnimacjęWebkit: typeof onwebkitanimationend;
var gdyPowtórzonoAnimacjęWebkit: typeof onwebkitanimationiteration;
var gdyRozpoczętoAnimacjęWebkit: typeof onwebkitanimationstart;
var gdyZakończonoPrzejścieWebkit: typeof onwebkittransitionend;
var gdyPokręconoKółkiem: typeof onwheel;
var gdyWydrukowano: typeof onafterprint;
var gdyPrzedDrukowaniem: typeof onbeforeprint;
var gdyPrzedOpuszczeniem: typeof onbeforeunload;
var gdyPodłączonoPad: typeof ongamepadconnected;
var gdyOdłączonoPad: typeof ongamepaddisconnected;
var gdyZmienionoFragmentAdresu: typeof onhashchange;
var gdyZmienionoJęzyk: typeof onlanguagechange;
var gdyOtrzymanoWiadomość: typeof onmessage;
var gdyBłądWiadomości: typeof onmessageerror;
var gdyUtraconoSieć: typeof onoffline;
var gdyOdzyskanoSieć: typeof ononline;
var gdyUkrytoStronę: typeof onpagehide;
var gdyOdsłoniętoStronę: typeof onpagereveal;
var gdyPokazanoStronę: typeof onpageshow;
var gdyPodmienionoStronę: typeof onpageswap;
var gdyZmienionoStanHistorii: typeof onpopstate;
var gdyObsłużonoOdrzucenie: typeof onrejectionhandled;
var gdyZmienionoMagazyn: typeof onstorage;
var gdyNieobsłużoneOdrzucenie: typeof onunhandledrejection;
var gdyOpuszczono: typeof onunload;
var pamięćLokalna: typeof localStorage;
var pamięciPodręczne: typeof caches;
var izolowanyOdInnychPochodzeń: typeof crossOriginIsolated;
var kryptografia: typeof crypto;
var indeksowanaBazaDanych: typeof indexedDB;
var jestBezpiecznymKontekstem: typeof isSecureContext;
var pochodzenie: typeof origin;
var wydajność: typeof performance;
// @tłumaczy createImageBitmap
var utwórzBitmapęObrazu: {
    (image: ImageBitmapSource, options?: (ImageBitmapOptions | polskie.We_ImageBitmapOptions)): Promise<ImageBitmap>;
    (image: ImageBitmapSource, sx: number, sy: number, sw: number, sh: number, options?: (ImageBitmapOptions | polskie.We_ImageBitmapOptions)): Promise<ImageBitmap>;
  } & typeof createImageBitmap;
var zgłośBłąd: typeof reportError;
var pamięćSesji: typeof sessionStorage;
// @tłumaczy addEventListener
var dodajNasłuch: {
    <K extends keyof WindowEventMap>(type: K, listener: (this: Window, ev: WindowEventMap[K]) => any, options?: boolean | (AddEventListenerOptions | polskie.We_AddEventListenerOptions)): void;
    (type: string, listener: EventListenerOrEventListenerObject, options?: boolean | (AddEventListenerOptions | polskie.We_AddEventListenerOptions)): void;
  } & typeof addEventListener;
// @tłumaczy removeEventListener
var usuńNasłuch: {
    <K extends keyof WindowEventMap>(type: K, listener: (this: Window, ev: WindowEventMap[K]) => any, options?: boolean | (EventListenerOptions | polskie.We_EventListenerOptions)): void;
    (type: string, listener: EventListenerOrEventListenerObject, options?: boolean | (EventListenerOptions | polskie.We_EventListenerOptions)): void;
  } & typeof removeEventListener;
interface QueuingStrategy<T = any> {
  limitZapełnienia: QueuingStrategy<T>['highWaterMark'];
  rozmiar: QueuingStrategy<T>['size'];
}
interface ARIAMixin {
  ariaElementAktywnegoPotomka: ARIAMixin['ariaActiveDescendantElement'];
  ariaAtomowy: ARIAMixin['ariaAtomic'];
  ariaAutouzupełnianie: ARIAMixin['ariaAutoComplete'];
  ariaEtykietaBraille: ARIAMixin['ariaBrailleLabel'];
  ariaOpisRoliBraille: ARIAMixin['ariaBrailleRoleDescription'];
  ariaZajęty: ARIAMixin['ariaBusy'];
  ariaZaznaczony: ARIAMixin['ariaChecked'];
  ariaLiczbaKolumn: ARIAMixin['ariaColCount'];
  ariaIndeksKolumny: ARIAMixin['ariaColIndex'];
  ariaTekstIndeksuKolumny: ARIAMixin['ariaColIndexText'];
  ariaRozpiętośćKolumn: ARIAMixin['ariaColSpan'];
  ariaElementySterowane: ARIAMixin['ariaControlsElements'];
  ariaBieżący: ARIAMixin['ariaCurrent'];
  ariaElementyOpisujące: ARIAMixin['ariaDescribedByElements'];
  ariaOpis: ARIAMixin['ariaDescription'];
  ariaElementySzczegółów: ARIAMixin['ariaDetailsElements'];
  ariaWyłączony: ARIAMixin['ariaDisabled'];
  ariaElementyKomunikatuBłędu: ARIAMixin['ariaErrorMessageElements'];
  ariaRozwinięty: ARIAMixin['ariaExpanded'];
  ariaElementyDalszegoPrzepływu: ARIAMixin['ariaFlowToElements'];
  ariaMaWyskakująceOkno: ARIAMixin['ariaHasPopup'];
  ariaUkryty: ARIAMixin['ariaHidden'];
  ariaNiepoprawny: ARIAMixin['ariaInvalid'];
  ariaSkrótyKlawiszowe: ARIAMixin['ariaKeyShortcuts'];
  ariaEtykieta: ARIAMixin['ariaLabel'];
  ariaElementyEtykietujące: ARIAMixin['ariaLabelledByElements'];
  ariaPoziom: ARIAMixin['ariaLevel'];
  ariaNaŻywo: ARIAMixin['ariaLive'];
  ariaModalny: ARIAMixin['ariaModal'];
  ariaWielowierszowy: ARIAMixin['ariaMultiLine'];
  ariaWielokrotnyWybór: ARIAMixin['ariaMultiSelectable'];
  ariaOrientacja: ARIAMixin['ariaOrientation'];
  ariaElementyPosiadane: ARIAMixin['ariaOwnsElements'];
  ariaPodpowiedź: ARIAMixin['ariaPlaceholder'];
  ariaPozycjaWZbiorze: ARIAMixin['ariaPosInSet'];
  ariaWciśnięty: ARIAMixin['ariaPressed'];
  ariaTylkoOdczyt: ARIAMixin['ariaReadOnly'];
  ariaIstotneZmiany: ARIAMixin['ariaRelevant'];
  ariaWymagany: ARIAMixin['ariaRequired'];
  ariaOpisRoli: ARIAMixin['ariaRoleDescription'];
  ariaLiczbaWierszy: ARIAMixin['ariaRowCount'];
  ariaIndeksWiersza: ARIAMixin['ariaRowIndex'];
  ariaTekstIndeksuWiersza: ARIAMixin['ariaRowIndexText'];
  ariaRozpiętośćWierszy: ARIAMixin['ariaRowSpan'];
  ariaWybrany: ARIAMixin['ariaSelected'];
  ariaRozmiarZbioru: ARIAMixin['ariaSetSize'];
  ariaSortowanie: ARIAMixin['ariaSort'];
  ariaWartośćMaksymalna: ARIAMixin['ariaValueMax'];
  ariaWartośćMinimalna: ARIAMixin['ariaValueMin'];
  ariaWartośćBieżąca: ARIAMixin['ariaValueNow'];
  ariaTekstWartości: ARIAMixin['ariaValueText'];
  rola: ARIAMixin['role'];
}
interface AbstractRange {
  readonly zwinięty: AbstractRange['collapsed'];
  readonly kontenerKońcowy: AbstractRange['endContainer'];
  readonly przesunięcieKońca: AbstractRange['endOffset'];
  readonly kontenerPoczątkowy: AbstractRange['startContainer'];
  readonly przesunięciePoczątku: AbstractRange['startOffset'];
}
interface AbstractWorker {
  przyBłędzie: AbstractWorker['onerror'];
}
interface AnalyserNode {
  rozmiarFFT: AnalyserNode['fftSize'];
  readonly liczbaPrzedziałówCzęstotliwości: AnalyserNode['frequencyBinCount'];
  maksDecybele: AnalyserNode['maxDecibels'];
  minDecybele: AnalyserNode['minDecibels'];
  stałaCzasowaWygładzania: AnalyserNode['smoothingTimeConstant'];
  pobierzBajtoweDaneCzęstotliwości: AnalyserNode['getByteFrequencyData'];
  pobierzBajtoweDaneDziedzinyCzasu: AnalyserNode['getByteTimeDomainData'];
  pobierzZmiennoprzecinkoweDaneCzęstotliwości: AnalyserNode['getFloatFrequencyData'];
  pobierzZmiennoprzecinkoweDaneDziedzinyCzasu: AnalyserNode['getFloatTimeDomainData'];
}
interface Animatable {
  // @tłumaczy animate
  animuj(keyframes: (Keyframe | polskie.We_Keyframe)[] | (PropertyIndexedKeyframes | polskie.We_PropertyIndexedKeyframes) | null, options?: number | (KeyframeAnimationOptions | polskie.We_KeyframeAnimationOptions)): Animation;
  // @tłumaczy getAnimations
  pobierzAnimacje(options?: (GetAnimationsOptions | polskie.We_GetAnimationsOptions)): Animation[];
}
interface Animation {
  bieżącyCzas: Animation['currentTime'];
  efekt: Animation['effect'];
  readonly ukończono: Animation['finished'];
  przyAnulowaniu: Animation['oncancel'];
  przyZakończeniuAnimacji: Animation['onfinish'];
  przyUsunięciu: Animation['onremove'];
  readonly oczekujący: Animation['pending'];
  readonly stanOdtwarzaniaAnimacjiObiektu: Animation['playState'];
  prędkośćOdtwarzania: Animation['playbackRate'];
  readonly gotowość: Animation['ready'];
  readonly zastąpStanHistorii: Animation['replaceState'];
  czasPoczątkowy: Animation['startTime'];
  ośCzasu: Animation['timeline'];
  anuluj: Animation['cancel'];
  zatwierdźStyle: Animation['commitStyles'];
  dokończ: Animation['finish'];
  wstrzymaj: Animation['pause'];
  utrwal: Animation['persist'];
  odtwórz: Animation['play'];
  odwróć: Animation['reverse'];
  zaktualizujPrędkośćOdtwarzania: Animation['updatePlaybackRate'];
}
interface AnimationEffect {
  // @tłumaczy getComputedTiming
  pobierzObliczoneUstawieniaCzasowe(): (ComputedEffectTiming & polskie.Wy_ComputedEffectTiming);
  // @tłumaczy getTiming
  pobierzUstawieniaCzasowe(): (EffectTiming & polskie.Wy_EffectTiming);
  // @tłumaczy updateTiming
  zaktualizujUstawieniaCzasowe(timing?: (OptionalEffectTiming | polskie.We_OptionalEffectTiming)): void;
}
interface AnimationEvent {
  readonly nazwaAnimacji: AnimationEvent['animationName'];
  readonly upłyniętyCzas: AnimationEvent['elapsedTime'];
  readonly pseudoelement: AnimationEvent['pseudoElement'];
}
interface AnimationFrameProvider {
  anulujKlatkę: AnimationFrameProvider['cancelAnimationFrame'];
  następnaKlatka: AnimationFrameProvider['requestAnimationFrame'];
}
interface AnimationPlaybackEvent {
  readonly bieżącyCzas: AnimationPlaybackEvent['currentTime'];
  readonly czasNaOsi: AnimationPlaybackEvent['timelineTime'];
}
interface AnimationTimeline {
  readonly bieżącyCzas: AnimationTimeline['currentTime'];
}
interface Attr {
  readonly nazwaLokalna: Attr['localName'];
  readonly nazwa: Attr['name'];
  readonly uriPrzestrzeniNazw: Attr['namespaceURI'];
  readonly dokumentWłaściciela: Attr['ownerDocument'];
  readonly elementWłaściciel: Attr['ownerElement'];
  readonly przedrostek: Attr['prefix'];
  readonly podany: Attr['specified'];
  wartość: Attr['value'];
  tekst: Attr['textContent'];
}
interface AudioBuffer {
  readonly czasTrwania: AudioBuffer['duration'];
  readonly rozmiar: AudioBuffer['length'];
  readonly ilośćKanałów: AudioBuffer['numberOfChannels'];
  readonly częstotliwośćPróbkowania: AudioBuffer['sampleRate'];
  kopiujZKanału: AudioBuffer['copyFromChannel'];
  kopiujDoKanału: AudioBuffer['copyToChannel'];
  pobierzDaneKanału: AudioBuffer['getChannelData'];
}
interface AudioBufferSourceNode {
  bufor: AudioBufferSourceNode['buffer'];
  readonly odstrojenie: AudioBufferSourceNode['detune'];
  zapętlenie: AudioBufferSourceNode['loop'];
  koniecPętli: AudioBufferSourceNode['loopEnd'];
  początekPętli: AudioBufferSourceNode['loopStart'];
  readonly prędkośćOdtwarzania: AudioBufferSourceNode['playbackRate'];
  rozpocznij: AudioBufferSourceNode['start'];
}
interface AudioContext {
  readonly opóźnienieBazowe: AudioContext['baseLatency'];
  readonly opóźnienieWyjściowe: AudioContext['outputLatency'];
  zamknij: AudioContext['close'];
  utwórzŹródłoZElementuMediów: AudioContext['createMediaElementSource'];
  utwórzCelStrumieniaMediów: AudioContext['createMediaStreamDestination'];
  utwórzŹródłoStrumieniaMediów: AudioContext['createMediaStreamSource'];
  // @tłumaczy getOutputTimestamp
  pobierzWyjściowyZnacznikCzasu(): (AudioTimestamp & polskie.Wy_AudioTimestamp);
  wznów: AudioContext['resume'];
  zawieś: AudioContext['suspend'];
}
interface AudioData {
  readonly czasTrwania: AudioData['duration'];
  readonly sformatuj: AudioData['format'];
  readonly ilośćKanałów: AudioData['numberOfChannels'];
  readonly liczbaRamekDźwięku: AudioData['numberOfFrames'];
  readonly częstotliwośćPróbkowania: AudioData['sampleRate'];
  readonly sygnaturaCzasowa: AudioData['timestamp'];
  // @tłumaczy allocationSize
  rozmiarAlokacji(options: (AudioDataCopyToOptions | polskie.We_AudioDataCopyToOptions)): number;
  klonuj: AudioData['clone'];
  zamknij: AudioData['close'];
  // @tłumaczy copyTo
  kopiujDo(destination: AllowSharedBufferSource, options: (AudioDataCopyToOptions | polskie.We_AudioDataCopyToOptions)): void;
}
interface AudioDecoder {
  readonly rozmiarKolejkiDekodowania: AudioDecoder['decodeQueueSize'];
  przyZdjęciuZKolejki: AudioDecoder['ondequeue'];
  readonly stan: AudioDecoder['state'];
  zamknij: AudioDecoder['close'];
  // @tłumaczy configure
  skonfiguruj(config: (AudioDecoderConfig | polskie.We_AudioDecoderConfig)): void;
  zdekoduj: AudioDecoder['decode'];
  opróżnijKolejkęPoleceń: AudioDecoder['flush'];
  zresetuj: AudioDecoder['reset'];
}
interface AudioDestinationNode {
  readonly maksLiczbaKanałów: AudioDestinationNode['maxChannelCount'];
}
interface AudioEncoder {
  readonly rozmiarKolejkiKodowania: AudioEncoder['encodeQueueSize'];
  przyZdjęciuZKolejki: AudioEncoder['ondequeue'];
  readonly stan: AudioEncoder['state'];
  zamknij: AudioEncoder['close'];
  // @tłumaczy configure
  skonfiguruj(config: (AudioEncoderConfig | polskie.We_AudioEncoderConfig)): void;
  zakoduj: AudioEncoder['encode'];
  opróżnijKolejkęPoleceń: AudioEncoder['flush'];
  zresetuj: AudioEncoder['reset'];
}
interface AudioListener {
  readonly przódX: AudioListener['forwardX'];
  readonly przódY: AudioListener['forwardY'];
  readonly przódZ: AudioListener['forwardZ'];
  readonly pozycjaDźwiękuX: AudioListener['positionX'];
  readonly pozycjaDźwiękuY: AudioListener['positionY'];
  readonly pozycjaDźwiękuZ: AudioListener['positionZ'];
  readonly góraX: AudioListener['upX'];
  readonly góraY: AudioListener['upY'];
  readonly góraZ: AudioListener['upZ'];
  ustawOrientację: AudioListener['setOrientation'];
  ustawPozycję: AudioListener['setPosition'];
}
interface AudioNode {
  liczbaKanałów: AudioNode['channelCount'];
  trybLiczbyKanałów: AudioNode['channelCountMode'];
  interpretacjaKanałów: AudioNode['channelInterpretation'];
  readonly kontekst: AudioNode['context'];
  readonly liczbaWejść: AudioNode['numberOfInputs'];
  readonly liczbaWyjść: AudioNode['numberOfOutputs'];
  podłącz: AudioNode['connect'];
  rozłącz: AudioNode['disconnect'];
}
interface AudioParam {
  częstotliwośćAutomatyzacji: AudioParam['automationRate'];
  readonly wartośćDomyślna: AudioParam['defaultValue'];
  readonly wartośćMaksymalna: AudioParam['maxValue'];
  readonly wartośćMinimalna: AudioParam['minValue'];
  wartość: AudioParam['value'];
  anulujITrzymajWChwili: AudioParam['cancelAndHoldAtTime'];
  anulujZaplanowaneWartości: AudioParam['cancelScheduledValues'];
  wykładniczePrzejścieDoWartościWChwili: AudioParam['exponentialRampToValueAtTime'];
  liniowePrzejścieDoWartościWChwili: AudioParam['linearRampToValueAtTime'];
  ustawCelWChwili: AudioParam['setTargetAtTime'];
  ustawWartośćWChwili: AudioParam['setValueAtTime'];
  ustawKrzywąWartościWChwili: AudioParam['setValueCurveAtTime'];
}
interface AudioParamMap {
  dlaKażdego: AudioParamMap['forEach'];
}
interface AudioProcessingEvent {
  readonly buforWejściowy: AudioProcessingEvent['inputBuffer'];
  readonly buforWyjściowy: AudioProcessingEvent['outputBuffer'];
  readonly czasOdtwarzania: AudioProcessingEvent['playbackTime'];
}
interface AudioScheduledSourceNode {
  przyZakończeniu: AudioScheduledSourceNode['onended'];
  rozpocznij: AudioScheduledSourceNode['start'];
  zatrzymaj: AudioScheduledSourceNode['stop'];
}
interface AudioWorkletNode {
  przyBłędzieProcesora: AudioWorkletNode['onprocessorerror'];
  readonly parametryProcesora: AudioWorkletNode['parameters'];
}
interface AuthenticatorAssertionResponse {
  readonly daneUwierzytelniacza: AuthenticatorAssertionResponse['authenticatorData'];
  readonly podpis: AuthenticatorAssertionResponse['signature'];
  readonly uchwytUżytkownika: AuthenticatorAssertionResponse['userHandle'];
}
interface AuthenticatorAttestationResponse {
  readonly obiektAtestacji: AuthenticatorAttestationResponse['attestationObject'];
  pobierzDaneUwierzytelniacza: AuthenticatorAttestationResponse['getAuthenticatorData'];
  pobierzKluczPubliczny: AuthenticatorAttestationResponse['getPublicKey'];
  pobierzAlgorytmKluczaPublicznego: AuthenticatorAttestationResponse['getPublicKeyAlgorithm'];
  pobierzTransporty: AuthenticatorAttestationResponse['getTransports'];
}
interface AuthenticatorResponse {
  readonly daneKlientaJSON: AuthenticatorResponse['clientDataJSON'];
}
interface BarProp {
  readonly widoczny: BarProp['visible'];
}
interface BaseAudioContext {
  readonly workletDźwiękowy: BaseAudioContext['audioWorklet'];
  readonly bieżącyCzas: BaseAudioContext['currentTime'];
  readonly miejsceDocelowe: BaseAudioContext['destination'];
  readonly słuchacz: BaseAudioContext['listener'];
  przyZmianieStanu: BaseAudioContext['onstatechange'];
  readonly częstotliwośćPróbkowania: BaseAudioContext['sampleRate'];
  readonly stan: BaseAudioContext['state'];
  utwórzAnalizator: BaseAudioContext['createAnalyser'];
  utwórzFiltrBikwadratowy: BaseAudioContext['createBiquadFilter'];
  utwórzBufor: BaseAudioContext['createBuffer'];
  utwórzŹródłoBufora: BaseAudioContext['createBufferSource'];
  utwórzŁącznikKanałów: BaseAudioContext['createChannelMerger'];
  utwórzRozdzielaczKanałów: BaseAudioContext['createChannelSplitter'];
  utwórzŹródłoStałe: BaseAudioContext['createConstantSource'];
  utwórzSplatacz: BaseAudioContext['createConvolver'];
  utwórzOpóźnienie: BaseAudioContext['createDelay'];
  utwórzKompresorDynamiki: BaseAudioContext['createDynamicsCompressor'];
  utwórzWzmocnienie: BaseAudioContext['createGain'];
  utwórzFiltrIIR: BaseAudioContext['createIIRFilter'];
  utwórzOscylator: BaseAudioContext['createOscillator'];
  utwórzPanoramowanie: BaseAudioContext['createPanner'];
  // @tłumaczy createPeriodicWave
  utwórzFalęOkresową(real: number[] | Float32Array, imag: number[] | Float32Array, constraints?: (PeriodicWaveConstraints | polskie.We_PeriodicWaveConstraints)): PeriodicWave;
  utwórzFalęOkresową(real: Iterable<number>, imag: Iterable<number>, constraints?: (PeriodicWaveConstraints | polskie.We_PeriodicWaveConstraints)): PeriodicWave;
  utwórzProcesorSkryptowy: BaseAudioContext['createScriptProcessor'];
  utwórzPanoramowanieStereo: BaseAudioContext['createStereoPanner'];
  utwórzKształtownikFali: BaseAudioContext['createWaveShaper'];
  zdekodujDaneDźwiękowe: BaseAudioContext['decodeAudioData'];
}
interface BeforeUnloadEvent {
  wartośćZwrotna: BeforeUnloadEvent['returnValue'];
}
interface BiquadFilterNode {
  readonly odstrojenie: BiquadFilterNode['detune'];
  readonly częstotliwość: BiquadFilterNode['frequency'];
  readonly wzmocnienie: BiquadFilterNode['gain'];
  rodzajZdarzenia: BiquadFilterNode['type'];
  pobierzOdpowiedźCzęstotliwościową: BiquadFilterNode['getFrequencyResponse'];
}
interface Blob {
  readonly rozmiar: Blob['size'];
  readonly rodzajZdarzenia: Blob['type'];
  buforTablicy: Blob['arrayBuffer'];
  bajty: Blob['bytes'];
  wytnij: Blob['slice'];
  strumień: Blob['stream'];
  jakoTekst: Blob['text'];
}
interface BlobEvent {
  readonly zawartośćDanych: BlobEvent['data'];
  readonly kodCzasowy: BlobEvent['timecode'];
}
interface Body {
  readonly treść: Body['body'];
  readonly treśćZużyta: Body['bodyUsed'];
  buforTablicy: Body['arrayBuffer'];
  obiektBinarny: Body['blob'];
  bajty: Body['bytes'];
  daneFormularza: Body['formData'];
  odczytajJSON: Body['json'];
  jakoTekst: Body['text'];
}
interface BroadcastChannel {
  readonly nazwa: BroadcastChannel['name'];
  przyWiadomości: BroadcastChannel['onmessage'];
  przyBłędzieWiadomości: BroadcastChannel['onmessageerror'];
  zamknij: BroadcastChannel['close'];
  wyślijWiadomość: BroadcastChannel['postMessage'];
}
interface ByteLengthQueuingStrategy {
  readonly limitZapełnienia: ByteLengthQueuingStrategy['highWaterMark'];
  readonly rozmiar: ByteLengthQueuingStrategy['size'];
}
interface CSPViolationReportBody {
  readonly zablokowanyURL: CSPViolationReportBody['blockedURL'];
  readonly numerKolumny: CSPViolationReportBody['columnNumber'];
  readonly sposóbEgzekwowania: CSPViolationReportBody['disposition'];
  readonly urlDokumentu: CSPViolationReportBody['documentURL'];
  readonly obowiązującaDyrektywa: CSPViolationReportBody['effectiveDirective'];
  readonly numerWiersza: CSPViolationReportBody['lineNumber'];
  readonly oryginalnaPolityka: CSPViolationReportBody['originalPolicy'];
  readonly stronaOdsyłająca: CSPViolationReportBody['referrer'];
  readonly próbka: CSPViolationReportBody['sample'];
  readonly plikŹródłowy: CSPViolationReportBody['sourceFile'];
  readonly kodStatusu: CSPViolationReportBody['statusCode'];
  naJSON: CSPViolationReportBody['toJSON'];
}
interface CSSAnimation {
  readonly nazwaAnimacji: CSSAnimation['animationName'];
}
interface CSSConditionRule {
  readonly tekstWarunku: CSSConditionRule['conditionText'];
}
interface CSSContainerRule {
  readonly nazwaKontenera: CSSContainerRule['containerName'];
  readonly zapytanieKontenera: CSSContainerRule['containerQuery'];
}
interface CSSCounterStyleRule {
  symboleAddytywne: CSSCounterStyleRule['additiveSymbols'];
  wartośćZastępcza: CSSCounterStyleRule['fallback'];
  nazwa: CSSCounterStyleRule['name'];
  ujemne: CSSCounterStyleRule['negative'];
  dopełnienieLicznika: CSSCounterStyleRule['pad'];
  przedrostek: CSSCounterStyleRule['prefix'];
  zakres: CSSCounterStyleRule['range'];
  odczytujJako: CSSCounterStyleRule['speakAs'];
  przyrostek: CSSCounterStyleRule['suffix'];
  symbole: CSSCounterStyleRule['symbols'];
  czasSystemowy: CSSCounterStyleRule['system'];
}
interface CSSFontFaceRule {
  styl: CSSFontFaceRule['style'];
}
interface CSSFontFeatureValuesRule {
  rodzinaCzcionki: CSSFontFeatureValuesRule['fontFamily'];
}
interface CSSFontPaletteValuesRule {
  readonly paletaBazowa: CSSFontPaletteValuesRule['basePalette'];
  readonly rodzinaCzcionki: CSSFontPaletteValuesRule['fontFamily'];
  readonly nazwa: CSSFontPaletteValuesRule['name'];
  readonly nadpisaneKolory: CSSFontPaletteValuesRule['overrideColors'];
}
interface CSSGroupingRule {
  readonly regułyCSS: CSSGroupingRule['cssRules'];
  skasujRegułę: CSSGroupingRule['deleteRule'];
  wstawRegułę: CSSGroupingRule['insertRule'];
}
interface CSSImportRule {
  readonly adres: CSSImportRule['href'];
  readonly nazwaWarstwy: CSSImportRule['layerName'];
  readonly arkuszStylów: CSSImportRule['styleSheet'];
  readonly tekstWarunkuObsługi: CSSImportRule['supportsText'];
}
interface CSSKeyframeRule {
  tekstKlatkiKluczowej: CSSKeyframeRule['keyText'];
  styl: CSSKeyframeRule['style'];
}
interface CSSKeyframesRule {
  readonly regułyCSS: CSSKeyframesRule['cssRules'];
  readonly rozmiar: CSSKeyframesRule['length'];
  nazwa: CSSKeyframesRule['name'];
  dołączRegułę: CSSKeyframesRule['appendRule'];
  skasujRegułę: CSSKeyframesRule['deleteRule'];
  znajdźRegułę: CSSKeyframesRule['findRule'];
}
interface CSSKeywordValue {
  wartość: CSSKeywordValue['value'];
}
interface CSSLayerBlockRule {
  readonly nazwa: CSSLayerBlockRule['name'];
}
interface CSSLayerStatementRule {
  readonly listaNazw: CSSLayerStatementRule['nameList'];
}
interface CSSMathClamp {
  readonly dolnaGranica: CSSMathClamp['lower'];
  readonly górnaGranica: CSSMathClamp['upper'];
  readonly wartość: CSSMathClamp['value'];
}
interface CSSMathInvert {
  readonly wartość: CSSMathInvert['value'];
}
interface CSSMathMax {
  readonly wartości: CSSMathMax['values'];
}
interface CSSMathMin {
  readonly wartości: CSSMathMin['values'];
}
interface CSSMathNegate {
  readonly wartość: CSSMathNegate['value'];
}
interface CSSMathProduct {
  readonly wartości: CSSMathProduct['values'];
}
interface CSSMathSum {
  readonly wartości: CSSMathSum['values'];
}
interface CSSMatrixComponent {
  macierz: CSSMatrixComponent['matrix'];
}
interface CSSNamespaceRule {
  readonly uriPrzestrzeniNazw: CSSNamespaceRule['namespaceURI'];
  readonly przedrostek: CSSNamespaceRule['prefix'];
}
interface CSSNestedDeclarations {
  styl: CSSNestedDeclarations['style'];
}
interface CSSNumericArray {
  readonly rozmiar: CSSNumericArray['length'];
  dlaKażdego: CSSNumericArray['forEach'];
  pary: CSSNumericArray['entries'];
  klucze: CSSNumericArray['keys'];
  wartości: CSSNumericArray['values'];
}
interface CSSNumericValue {
  dodaj: CSSNumericValue['add'];
  pojemnik: CSSNumericValue['div'];
  równy: CSSNumericValue['equals'];
  maksimum: CSSNumericValue['max'];
  minimum: CSSNumericValue['min'];
  pomnóż: CSSNumericValue['mul'];
  odejmij: CSSNumericValue['sub'];
  przeliczNa: CSSNumericValue['to'];
  naSumę: CSSNumericValue['toSum'];
  // @tłumaczy type
  rodzajZdarzenia(): (CSSNumericType & polskie.Wy_CSSNumericType);
}
interface CSSPageRule {
  tekstSelektora: CSSPageRule['selectorText'];
  styl: CSSPageRule['style'];
}
interface CSSPerspective {
  rozmiar: CSSPerspective['length'];
}
interface CSSPropertyRule {
  readonly dziedziczy: CSSPropertyRule['inherits'];
  readonly wartośćPoczątkowa: CSSPropertyRule['initialValue'];
  readonly nazwa: CSSPropertyRule['name'];
  readonly składnia: CSSPropertyRule['syntax'];
}
interface CSSRotate {
  kąt: CSSRotate['angle'];
  współrzędnaZ: CSSRotate['z'];
}
interface CSSRule {
  tekstCSS: CSSRule['cssText'];
  readonly regułaNadrzędna: CSSRule['parentRule'];
  readonly nadrzędnyArkuszStylów: CSSRule['parentStyleSheet'];
  readonly rodzajZdarzenia: CSSRule['type'];
  readonly REGUŁA_STYLU: CSSRule['STYLE_RULE'];
  readonly REGUŁA_CHARSET: CSSRule['CHARSET_RULE'];
  readonly REGUŁA_IMPORTU: CSSRule['IMPORT_RULE'];
  readonly REGUŁA_MEDIA: CSSRule['MEDIA_RULE'];
  readonly REGUŁA_FONT_FACE: CSSRule['FONT_FACE_RULE'];
  readonly REGUŁA_STRONY: CSSRule['PAGE_RULE'];
  readonly REGUŁA_PRZESTRZENI_NAZW: CSSRule['NAMESPACE_RULE'];
  readonly REGUŁA_KLATEK_KLUCZOWYCH: CSSRule['KEYFRAMES_RULE'];
  readonly REGUŁA_KLATKI_KLUCZOWEJ: CSSRule['KEYFRAME_RULE'];
  readonly REGUŁA_SUPPORTS: CSSRule['SUPPORTS_RULE'];
  readonly REGUŁA_STYLU_LICZNIKA: CSSRule['COUNTER_STYLE_RULE'];
  readonly REGUŁA_WARTOŚCI_FUNKCJI_CZCIONKI: CSSRule['FONT_FEATURE_VALUES_RULE'];
}
interface CSSRuleList {
  readonly rozmiar: CSSRuleList['length'];
  elementNaPozycji: CSSRuleList['item'];
}
interface CSSScale {
  współrzędnaZ: CSSScale['z'];
}
interface CSSScopeRule {
  readonly koniecZakresu: CSSScopeRule['end'];
  readonly rozpocznij: CSSScopeRule['start'];
}
interface CSSStyleDeclaration {
  kolorAkcentu: CSSStyleDeclaration['accentColor'];
  wyrównanieZawartości: CSSStyleDeclaration['alignContent'];
  wyrównanieElementów: CSSStyleDeclaration['alignItems'];
  wyrównanieWłasne: CSSStyleDeclaration['alignSelf'];
  liniaBazowaWyrównania: CSSStyleDeclaration['alignmentBaseline'];
  wszystkie: CSSStyleDeclaration['all'];
  animacja: CSSStyleDeclaration['animation'];
  kompozycjaAnimacji: CSSStyleDeclaration['animationComposition'];
  opóźnienieAnimacji: CSSStyleDeclaration['animationDelay'];
  kierunekAnimacji: CSSStyleDeclaration['animationDirection'];
  czasTrwaniaAnimacji: CSSStyleDeclaration['animationDuration'];
  trybWypełnieniaAnimacji: CSSStyleDeclaration['animationFillMode'];
  liczbaPowtórzeńAnimacji: CSSStyleDeclaration['animationIterationCount'];
  nazwaAnimacji: CSSStyleDeclaration['animationName'];
  stanOdtwarzaniaAnimacji: CSSStyleDeclaration['animationPlayState'];
  funkcjaCzasowaAnimacji: CSSStyleDeclaration['animationTimingFunction'];
  wygląd: CSSStyleDeclaration['appearance'];
  proporcje: CSSStyleDeclaration['aspectRatio'];
  filtrPodłoża: CSSStyleDeclaration['backdropFilter'];
  widocznośćTylnejŚciany: CSSStyleDeclaration['backfaceVisibility'];
  tło: CSSStyleDeclaration['background'];
  zakotwiczenieTła: CSSStyleDeclaration['backgroundAttachment'];
  trybMieszaniaTła: CSSStyleDeclaration['backgroundBlendMode'];
  przycinanieTła: CSSStyleDeclaration['backgroundClip'];
  kolorTła: CSSStyleDeclaration['backgroundColor'];
  obrazTła: CSSStyleDeclaration['backgroundImage'];
  początekTła: CSSStyleDeclaration['backgroundOrigin'];
  pozycjaTła: CSSStyleDeclaration['backgroundPosition'];
  pozycjaTłaX: CSSStyleDeclaration['backgroundPositionX'];
  pozycjaTłaY: CSSStyleDeclaration['backgroundPositionY'];
  powtarzanieTła: CSSStyleDeclaration['backgroundRepeat'];
  rozmiarTła: CSSStyleDeclaration['backgroundSize'];
  przesunięcieLiniiBazowej: CSSStyleDeclaration['baselineShift'];
  źródłoLiniiBazowej: CSSStyleDeclaration['baselineSource'];
  rozmiarBloku: CSSStyleDeclaration['blockSize'];
  obramowanie: CSSStyleDeclaration['border'];
  obramowanieBloku: CSSStyleDeclaration['borderBlock'];
  kolorObramowaniaBloku: CSSStyleDeclaration['borderBlockColor'];
  obramowanieKońcaBloku: CSSStyleDeclaration['borderBlockEnd'];
  kolorObramowaniaKońcaBloku: CSSStyleDeclaration['borderBlockEndColor'];
  stylObramowaniaKońcaBloku: CSSStyleDeclaration['borderBlockEndStyle'];
  szerokośćObramowaniaKońcaBloku: CSSStyleDeclaration['borderBlockEndWidth'];
  obramowaniePoczątkuBloku: CSSStyleDeclaration['borderBlockStart'];
  kolorObramowaniaPoczątkuBloku: CSSStyleDeclaration['borderBlockStartColor'];
  stylObramowaniaPoczątkuBloku: CSSStyleDeclaration['borderBlockStartStyle'];
  szerokośćObramowaniaPoczątkuBloku: CSSStyleDeclaration['borderBlockStartWidth'];
  stylObramowaniaBloku: CSSStyleDeclaration['borderBlockStyle'];
  szerokośćObramowaniaBloku: CSSStyleDeclaration['borderBlockWidth'];
  obramowanieDolne: CSSStyleDeclaration['borderBottom'];
  kolorObramowaniaDolnego: CSSStyleDeclaration['borderBottomColor'];
  zaokrąglenieLewegoDolnegoRogu: CSSStyleDeclaration['borderBottomLeftRadius'];
  zaokrągleniePrawegoDolnegoRogu: CSSStyleDeclaration['borderBottomRightRadius'];
  stylObramowaniaDolnego: CSSStyleDeclaration['borderBottomStyle'];
  szerokośćObramowaniaDolnego: CSSStyleDeclaration['borderBottomWidth'];
  scalanieObramowań: CSSStyleDeclaration['borderCollapse'];
  kolorObramowania: CSSStyleDeclaration['borderColor'];
  zaokrąglenieRoguKoniecKoniec: CSSStyleDeclaration['borderEndEndRadius'];
  zaokrąglenieRoguKoniecPoczątek: CSSStyleDeclaration['borderEndStartRadius'];
  obrazObramowania: CSSStyleDeclaration['borderImage'];
  wysunięcieObrazuObramowania: CSSStyleDeclaration['borderImageOutset'];
  powtarzanieObrazuObramowania: CSSStyleDeclaration['borderImageRepeat'];
  podziałObrazuObramowania: CSSStyleDeclaration['borderImageSlice'];
  źródłoObrazuObramowania: CSSStyleDeclaration['borderImageSource'];
  szerokośćObrazuObramowania: CSSStyleDeclaration['borderImageWidth'];
  obramowanieWiersza: CSSStyleDeclaration['borderInline'];
  kolorObramowaniaWiersza: CSSStyleDeclaration['borderInlineColor'];
  obramowanieKońcaWiersza: CSSStyleDeclaration['borderInlineEnd'];
  kolorObramowaniaKońcaWiersza: CSSStyleDeclaration['borderInlineEndColor'];
  stylObramowaniaKońcaWiersza: CSSStyleDeclaration['borderInlineEndStyle'];
  szerokośćObramowaniaKońcaWiersza: CSSStyleDeclaration['borderInlineEndWidth'];
  obramowaniePoczątkuWiersza: CSSStyleDeclaration['borderInlineStart'];
  kolorObramowaniaPoczątkuWiersza: CSSStyleDeclaration['borderInlineStartColor'];
  stylObramowaniaPoczątkuWiersza: CSSStyleDeclaration['borderInlineStartStyle'];
  szerokośćObramowaniaPoczątkuWiersza: CSSStyleDeclaration['borderInlineStartWidth'];
  stylObramowaniaWiersza: CSSStyleDeclaration['borderInlineStyle'];
  szerokośćObramowaniaWiersza: CSSStyleDeclaration['borderInlineWidth'];
  obramowanieLewe: CSSStyleDeclaration['borderLeft'];
  kolorObramowaniaLewego: CSSStyleDeclaration['borderLeftColor'];
  stylObramowaniaLewego: CSSStyleDeclaration['borderLeftStyle'];
  szerokośćObramowaniaLewego: CSSStyleDeclaration['borderLeftWidth'];
  zaokrąglenieObramowania: CSSStyleDeclaration['borderRadius'];
  obramowaniePrawe: CSSStyleDeclaration['borderRight'];
  kolorObramowaniaPrawego: CSSStyleDeclaration['borderRightColor'];
  stylObramowaniaPrawego: CSSStyleDeclaration['borderRightStyle'];
  szerokośćObramowaniaPrawego: CSSStyleDeclaration['borderRightWidth'];
  odstępObramowań: CSSStyleDeclaration['borderSpacing'];
  zaokrąglenieRoguPoczątekKoniec: CSSStyleDeclaration['borderStartEndRadius'];
  zaokrąglenieRoguPoczątekPoczątek: CSSStyleDeclaration['borderStartStartRadius'];
  stylObramowania: CSSStyleDeclaration['borderStyle'];
  obramowanieGórne: CSSStyleDeclaration['borderTop'];
  kolorObramowaniaGórnego: CSSStyleDeclaration['borderTopColor'];
  zaokrąglenieLewegoGórnegoRogu: CSSStyleDeclaration['borderTopLeftRadius'];
  zaokrągleniePrawegoGórnegoRogu: CSSStyleDeclaration['borderTopRightRadius'];
  stylObramowaniaGórnego: CSSStyleDeclaration['borderTopStyle'];
  szerokośćObramowaniaGórnego: CSSStyleDeclaration['borderTopWidth'];
  szerokośćObramowania: CSSStyleDeclaration['borderWidth'];
  dół: CSSStyleDeclaration['bottom'];
  podziałDekoracjiRamki: CSSStyleDeclaration['boxDecorationBreak'];
  cieńRamki: CSSStyleDeclaration['boxShadow'];
  sposóbWymiarowaniaRamki: CSSStyleDeclaration['boxSizing'];
  podziałPo: CSSStyleDeclaration['breakAfter'];
  podziałPrzed: CSSStyleDeclaration['breakBefore'];
  podziałWewnątrz: CSSStyleDeclaration['breakInside'];
  stronaPodpisu: CSSStyleDeclaration['captionSide'];
  kolorKursoraTekstu: CSSStyleDeclaration['caretColor'];
  wyczyść: CSSStyleDeclaration['clear'];
  przytnijDoŚcieżki: CSSStyleDeclaration['clip'];
  ścieżkaPrzycinania: CSSStyleDeclaration['clipPath'];
  regułaPrzycinania: CSSStyleDeclaration['clipRule'];
  kolor: CSSStyleDeclaration['color'];
  interpolacjaKolorów: CSSStyleDeclaration['colorInterpolation'];
  interpolacjaKolorówFiltrów: CSSStyleDeclaration['colorInterpolationFilters'];
  schematKolorów: CSSStyleDeclaration['colorScheme'];
  liczbaKolumn: CSSStyleDeclaration['columnCount'];
  wypełnianieKolumn: CSSStyleDeclaration['columnFill'];
  odstępKolumn: CSSStyleDeclaration['columnGap'];
  liniaMiędzyKolumnami: CSSStyleDeclaration['columnRule'];
  kolorLiniiMiędzyKolumnami: CSSStyleDeclaration['columnRuleColor'];
  stylLiniiMiędzyKolumnami: CSSStyleDeclaration['columnRuleStyle'];
  szerokośćLiniiMiędzyKolumnami: CSSStyleDeclaration['columnRuleWidth'];
  rozpiętośćNaKolumny: CSSStyleDeclaration['columnSpan'];
  szerokośćKolumny: CSSStyleDeclaration['columnWidth'];
  kolumny: CSSStyleDeclaration['columns'];
  izolowanie: CSSStyleDeclaration['contain'];
  wewnętrznyRozmiarBlokuPrzyIzolacji: CSSStyleDeclaration['containIntrinsicBlockSize'];
  wewnętrznaWysokośćPrzyIzolacji: CSSStyleDeclaration['containIntrinsicHeight'];
  wewnętrznyRozmiarWierszaPrzyIzolacji: CSSStyleDeclaration['containIntrinsicInlineSize'];
  wewnętrznyRozmiarPrzyIzolacji: CSSStyleDeclaration['containIntrinsicSize'];
  wewnętrznaSzerokośćPrzyIzolacji: CSSStyleDeclaration['containIntrinsicWidth'];
  kontener: CSSStyleDeclaration['container'];
  nazwaKontenera: CSSStyleDeclaration['containerName'];
  typKontenera: CSSStyleDeclaration['containerType'];
  zawartość: CSSStyleDeclaration['content'];
  widocznośćZawartości: CSSStyleDeclaration['contentVisibility'];
  zwiększanieLicznika: CSSStyleDeclaration['counterIncrement'];
  zerowanieLicznika: CSSStyleDeclaration['counterReset'];
  ustawianieLicznika: CSSStyleDeclaration['counterSet'];
  opływanieCSS: CSSStyleDeclaration['cssFloat'];
  tekstCSS: CSSStyleDeclaration['cssText'];
  kursor: CSSStyleDeclaration['cursor'];
  kierunek: CSSStyleDeclaration['direction'];
  wyświetlanie: CSSStyleDeclaration['display'];
  dominującaLiniaBazowa: CSSStyleDeclaration['dominantBaseline'];
  pusteKomórki: CSSStyleDeclaration['emptyCells'];
  wypełnij: CSSStyleDeclaration['fill'];
  krycieWypełnienia: CSSStyleDeclaration['fillOpacity'];
  regułaWypełnienia: CSSStyleDeclaration['fillRule'];
  filtruj: CSSStyleDeclaration['filter'];
  elastyczność: CSSStyleDeclaration['flex'];
  bazaElastyczna: CSSStyleDeclaration['flexBasis'];
  kierunekElastyczny: CSSStyleDeclaration['flexDirection'];
  przepływElastyczny: CSSStyleDeclaration['flexFlow'];
  rozrostElastyczny: CSSStyleDeclaration['flexGrow'];
  kurczenieElastyczne: CSSStyleDeclaration['flexShrink'];
  zawijanieElastyczne: CSSStyleDeclaration['flexWrap'];
  opływanie: CSSStyleDeclaration['float'];
  kolorZalewania: CSSStyleDeclaration['floodColor'];
  krycieZalewania: CSSStyleDeclaration['floodOpacity'];
  czcionka: CSSStyleDeclaration['font'];
  rodzinaCzcionki: CSSStyleDeclaration['fontFamily'];
  ustawieniaFunkcjiCzcionki: CSSStyleDeclaration['fontFeatureSettings'];
  kerningCzcionki: CSSStyleDeclaration['fontKerning'];
  optyczneSkalowanieCzcionki: CSSStyleDeclaration['fontOpticalSizing'];
  paletaCzcionki: CSSStyleDeclaration['fontPalette'];
  rozmiarCzcionki: CSSStyleDeclaration['fontSize'];
  korektaRozmiaruCzcionki: CSSStyleDeclaration['fontSizeAdjust'];
  rozciągnięcieCzcionki: CSSStyleDeclaration['fontStretch'];
  stylCzcionki: CSSStyleDeclaration['fontStyle'];
  syntezaCzcionki: CSSStyleDeclaration['fontSynthesis'];
  syntezaKapitalików: CSSStyleDeclaration['fontSynthesisSmallCaps'];
  syntezaStyluCzcionki: CSSStyleDeclaration['fontSynthesisStyle'];
  syntezaGrubościCzcionki: CSSStyleDeclaration['fontSynthesisWeight'];
  wariantCzcionki: CSSStyleDeclaration['fontVariant'];
  alternatywneGlifyCzcionki: CSSStyleDeclaration['fontVariantAlternates'];
  wariantKapitalików: CSSStyleDeclaration['fontVariantCaps'];
  wariantWschodnioazjatycki: CSSStyleDeclaration['fontVariantEastAsian'];
  wariantLigatur: CSSStyleDeclaration['fontVariantLigatures'];
  wariantCyfr: CSSStyleDeclaration['fontVariantNumeric'];
  wariantPozycjiGlifów: CSSStyleDeclaration['fontVariantPosition'];
  ustawieniaZmiennościCzcionki: CSSStyleDeclaration['fontVariationSettings'];
  grubośćCzcionki: CSSStyleDeclaration['fontWeight'];
  dostosowanieWymuszonychKolorów: CSSStyleDeclaration['forcedColorAdjust'];
  odstęp: CSSStyleDeclaration['gap'];
  siatka: CSSStyleDeclaration['grid'];
  obszarSiatki: CSSStyleDeclaration['gridArea'];
  automatyczneKolumnySiatki: CSSStyleDeclaration['gridAutoColumns'];
  automatycznyPrzepływSiatki: CSSStyleDeclaration['gridAutoFlow'];
  automatyczneWierszeSiatki: CSSStyleDeclaration['gridAutoRows'];
  kolumnaSiatki: CSSStyleDeclaration['gridColumn'];
  koniecKolumnySiatki: CSSStyleDeclaration['gridColumnEnd'];
  odstępKolumnSiatki: CSSStyleDeclaration['gridColumnGap'];
  początekKolumnySiatki: CSSStyleDeclaration['gridColumnStart'];
  odstępSiatki: CSSStyleDeclaration['gridGap'];
  wierszSiatki: CSSStyleDeclaration['gridRow'];
  koniecWierszaSiatki: CSSStyleDeclaration['gridRowEnd'];
  odstępWierszySiatki: CSSStyleDeclaration['gridRowGap'];
  początekWierszaSiatki: CSSStyleDeclaration['gridRowStart'];
  szablonSiatki: CSSStyleDeclaration['gridTemplate'];
  obszarySzablonuSiatki: CSSStyleDeclaration['gridTemplateAreas'];
  kolumnySzablonuSiatki: CSSStyleDeclaration['gridTemplateColumns'];
  wierszeSzablonuSiatki: CSSStyleDeclaration['gridTemplateRows'];
  wysokośćWłasna: CSSStyleDeclaration['height'];
  znakPrzenoszenia: CSSStyleDeclaration['hyphenateCharacter'];
  limitZnakówPrzenoszenia: CSSStyleDeclaration['hyphenateLimitChars'];
  przenoszenieWyrazów: CSSStyleDeclaration['hyphens'];
  orientacjaObrazu: CSSStyleDeclaration['imageOrientation'];
  renderowanieObrazu: CSSStyleDeclaration['imageRendering'];
  rozmiarWiersza: CSSStyleDeclaration['inlineSize'];
  wcięcie: CSSStyleDeclaration['inset'];
  wcięcieBloku: CSSStyleDeclaration['insetBlock'];
  wcięcieKońcaBloku: CSSStyleDeclaration['insetBlockEnd'];
  wcięciePoczątkuBloku: CSSStyleDeclaration['insetBlockStart'];
  wcięcieWiersza: CSSStyleDeclaration['insetInline'];
  wcięcieKońcaWiersza: CSSStyleDeclaration['insetInlineEnd'];
  wcięciePoczątkuWiersza: CSSStyleDeclaration['insetInlineStart'];
  odizolowanie: CSSStyleDeclaration['isolation'];
  justowanieZawartości: CSSStyleDeclaration['justifyContent'];
  justowanieElementów: CSSStyleDeclaration['justifyItems'];
  justowanieWłasne: CSSStyleDeclaration['justifySelf'];
  lewo: CSSStyleDeclaration['left'];
  readonly rozmiar: CSSStyleDeclaration['length'];
  odstępMiędzyLiterami: CSSStyleDeclaration['letterSpacing'];
  kolorOświetlenia: CSSStyleDeclaration['lightingColor'];
  sposóbŁamaniaWierszy: CSSStyleDeclaration['lineBreak'];
  wysokośćWiersza: CSSStyleDeclaration['lineHeight'];
  stylListy: CSSStyleDeclaration['listStyle'];
  obrazPunktuListy: CSSStyleDeclaration['listStyleImage'];
  pozycjaPunktuListy: CSSStyleDeclaration['listStylePosition'];
  typPunktuListy: CSSStyleDeclaration['listStyleType'];
  margines: CSSStyleDeclaration['margin'];
  marginesBloku: CSSStyleDeclaration['marginBlock'];
  marginesKońcaBloku: CSSStyleDeclaration['marginBlockEnd'];
  marginesPoczątkuBloku: CSSStyleDeclaration['marginBlockStart'];
  marginesDolny: CSSStyleDeclaration['marginBottom'];
  marginesWiersza: CSSStyleDeclaration['marginInline'];
  marginesKońcaWiersza: CSSStyleDeclaration['marginInlineEnd'];
  marginesPoczątkuWiersza: CSSStyleDeclaration['marginInlineStart'];
  marginesLewy: CSSStyleDeclaration['marginLeft'];
  marginesPrawy: CSSStyleDeclaration['marginRight'];
  marginesGórny: CSSStyleDeclaration['marginTop'];
  znacznikLinii: CSSStyleDeclaration['marker'];
  znacznikKońca: CSSStyleDeclaration['markerEnd'];
  znacznikŚrodka: CSSStyleDeclaration['markerMid'];
  znacznikPoczątku: CSSStyleDeclaration['markerStart'];
  maska: CSSStyleDeclaration['mask'];
  przycinanieMaski: CSSStyleDeclaration['maskClip'];
  składanieMaski: CSSStyleDeclaration['maskComposite'];
  obrazMaski: CSSStyleDeclaration['maskImage'];
  trybMaski: CSSStyleDeclaration['maskMode'];
  początekMaski: CSSStyleDeclaration['maskOrigin'];
  pozycjaMaski: CSSStyleDeclaration['maskPosition'];
  powtarzanieMaski: CSSStyleDeclaration['maskRepeat'];
  rozmiarMaski: CSSStyleDeclaration['maskSize'];
  typMaski: CSSStyleDeclaration['maskType'];
  głębiaMatematyczna: CSSStyleDeclaration['mathDepth'];
  stylMatematyczny: CSSStyleDeclaration['mathStyle'];
  maksRozmiarBloku: CSSStyleDeclaration['maxBlockSize'];
  maksWysokość: CSSStyleDeclaration['maxHeight'];
  maksRozmiarWiersza: CSSStyleDeclaration['maxInlineSize'];
  maksSzerokość: CSSStyleDeclaration['maxWidth'];
  minRozmiarBloku: CSSStyleDeclaration['minBlockSize'];
  minWysokość: CSSStyleDeclaration['minHeight'];
  minRozmiarWiersza: CSSStyleDeclaration['minInlineSize'];
  minSzerokość: CSSStyleDeclaration['minWidth'];
  trybMieszaniaWarstw: CSSStyleDeclaration['mixBlendMode'];
  dopasowanieObiektu: CSSStyleDeclaration['objectFit'];
  pozycjaObiektu: CSSStyleDeclaration['objectPosition'];
  przesunięcie: CSSStyleDeclaration['offset'];
  kotwicaPrzesunięcia: CSSStyleDeclaration['offsetAnchor'];
  odległośćPrzesunięcia: CSSStyleDeclaration['offsetDistance'];
  ścieżkaPrzesunięcia: CSSStyleDeclaration['offsetPath'];
  pozycjaPrzesunięcia: CSSStyleDeclaration['offsetPosition'];
  obrótPrzesunięcia: CSSStyleDeclaration['offsetRotate'];
  krycie: CSSStyleDeclaration['opacity'];
  kolejność: CSSStyleDeclaration['order'];
  sieroty: CSSStyleDeclaration['orphans'];
  kontur: CSSStyleDeclaration['outline'];
  kolorKonturu: CSSStyleDeclaration['outlineColor'];
  odsunięcieKonturu: CSSStyleDeclaration['outlineOffset'];
  stylKonturu: CSSStyleDeclaration['outlineStyle'];
  szerokośćKonturu: CSSStyleDeclaration['outlineWidth'];
  przepełnienie: CSSStyleDeclaration['overflow'];
  kotwicaPrzepełnienia: CSSStyleDeclaration['overflowAnchor'];
  przepełnienieBloku: CSSStyleDeclaration['overflowBlock'];
  marginesPrzycinaniaPrzepełnienia: CSSStyleDeclaration['overflowClipMargin'];
  przepełnienieWiersza: CSSStyleDeclaration['overflowInline'];
  zawijanieDługichWyrazów: CSSStyleDeclaration['overflowWrap'];
  przepełnienieX: CSSStyleDeclaration['overflowX'];
  przepełnienieY: CSSStyleDeclaration['overflowY'];
  zachowanieNadmiernegoPrzewijania: CSSStyleDeclaration['overscrollBehavior'];
  zachowanieNadmiernegoPrzewijaniaBloku: CSSStyleDeclaration['overscrollBehaviorBlock'];
  zachowanieNadmiernegoPrzewijaniaWiersza: CSSStyleDeclaration['overscrollBehaviorInline'];
  zachowanieNadmiernegoPrzewijaniaX: CSSStyleDeclaration['overscrollBehaviorX'];
  zachowanieNadmiernegoPrzewijaniaY: CSSStyleDeclaration['overscrollBehaviorY'];
  odstępWewnętrzny: CSSStyleDeclaration['padding'];
  odstępWewnętrznyBloku: CSSStyleDeclaration['paddingBlock'];
  odstępWewnętrznyKońcaBloku: CSSStyleDeclaration['paddingBlockEnd'];
  odstępWewnętrznyPoczątkuBloku: CSSStyleDeclaration['paddingBlockStart'];
  odstępWewnętrznyDolny: CSSStyleDeclaration['paddingBottom'];
  odstępWewnętrznyWiersza: CSSStyleDeclaration['paddingInline'];
  odstępWewnętrznyKońcaWiersza: CSSStyleDeclaration['paddingInlineEnd'];
  odstępWewnętrznyPoczątkuWiersza: CSSStyleDeclaration['paddingInlineStart'];
  odstępWewnętrznyLewy: CSSStyleDeclaration['paddingLeft'];
  odstępWewnętrznyPrawy: CSSStyleDeclaration['paddingRight'];
  odstępWewnętrznyGórny: CSSStyleDeclaration['paddingTop'];
  strona: CSSStyleDeclaration['page'];
  podziałStronyPo: CSSStyleDeclaration['pageBreakAfter'];
  podziałStronyPrzed: CSSStyleDeclaration['pageBreakBefore'];
  podziałStronyWewnątrz: CSSStyleDeclaration['pageBreakInside'];
  kolejnośćMalowania: CSSStyleDeclaration['paintOrder'];
  readonly regułaNadrzędna: CSSStyleDeclaration['parentRule'];
  perspektywa: CSSStyleDeclaration['perspective'];
  punktPerspektywy: CSSStyleDeclaration['perspectiveOrigin'];
  rozmieszczenieZawartości: CSSStyleDeclaration['placeContent'];
  rozmieszczenieElementów: CSSStyleDeclaration['placeItems'];
  rozmieszczenieWłasne: CSSStyleDeclaration['placeSelf'];
  zdarzeniaWskaźnika: CSSStyleDeclaration['pointerEvents'];
  pozycja: CSSStyleDeclaration['position'];
  dostosowanieKolorówDruku: CSSStyleDeclaration['printColorAdjust'];
  cudzysłowy: CSSStyleDeclaration['quotes'];
  zmieńRozmiar: CSSStyleDeclaration['resize'];
  prawo: CSSStyleDeclaration['right'];
  obróć: CSSStyleDeclaration['rotate'];
  odstępWierszy: CSSStyleDeclaration['rowGap'];
  wyrównanieRuby: CSSStyleDeclaration['rubyAlign'];
  pozycjaRuby: CSSStyleDeclaration['rubyPosition'];
  skala: CSSStyleDeclaration['scale'];
  zachowaniePrzewijania: CSSStyleDeclaration['scrollBehavior'];
  marginesPrzewijania: CSSStyleDeclaration['scrollMargin'];
  marginesPrzewijaniaBloku: CSSStyleDeclaration['scrollMarginBlock'];
  marginesPrzewijaniaKońcaBloku: CSSStyleDeclaration['scrollMarginBlockEnd'];
  marginesPrzewijaniaPoczątkuBloku: CSSStyleDeclaration['scrollMarginBlockStart'];
  marginesPrzewijaniaDolny: CSSStyleDeclaration['scrollMarginBottom'];
  marginesPrzewijaniaWiersza: CSSStyleDeclaration['scrollMarginInline'];
  marginesPrzewijaniaKońcaWiersza: CSSStyleDeclaration['scrollMarginInlineEnd'];
  marginesPrzewijaniaPoczątkuWiersza: CSSStyleDeclaration['scrollMarginInlineStart'];
  marginesPrzewijaniaLewy: CSSStyleDeclaration['scrollMarginLeft'];
  marginesPrzewijaniaPrawy: CSSStyleDeclaration['scrollMarginRight'];
  marginesPrzewijaniaGórny: CSSStyleDeclaration['scrollMarginTop'];
  odstępPrzewijania: CSSStyleDeclaration['scrollPadding'];
  odstępPrzewijaniaBloku: CSSStyleDeclaration['scrollPaddingBlock'];
  odstępPrzewijaniaKońcaBloku: CSSStyleDeclaration['scrollPaddingBlockEnd'];
  odstępPrzewijaniaPoczątkuBloku: CSSStyleDeclaration['scrollPaddingBlockStart'];
  odstępPrzewijaniaDolny: CSSStyleDeclaration['scrollPaddingBottom'];
  odstępPrzewijaniaWiersza: CSSStyleDeclaration['scrollPaddingInline'];
  odstępPrzewijaniaKońcaWiersza: CSSStyleDeclaration['scrollPaddingInlineEnd'];
  odstępPrzewijaniaPoczątkuWiersza: CSSStyleDeclaration['scrollPaddingInlineStart'];
  odstępPrzewijaniaLewy: CSSStyleDeclaration['scrollPaddingLeft'];
  odstępPrzewijaniaPrawy: CSSStyleDeclaration['scrollPaddingRight'];
  odstępPrzewijaniaGórny: CSSStyleDeclaration['scrollPaddingTop'];
  wyrównaniePrzyciąganiaPrzewijania: CSSStyleDeclaration['scrollSnapAlign'];
  zatrzymaniePrzyciąganiaPrzewijania: CSSStyleDeclaration['scrollSnapStop'];
  typPrzyciąganiaPrzewijania: CSSStyleDeclaration['scrollSnapType'];
  kolorPaskaPrzewijania: CSSStyleDeclaration['scrollbarColor'];
  miejsceNaPasekPrzewijania: CSSStyleDeclaration['scrollbarGutter'];
  szerokośćPaskaPrzewijania: CSSStyleDeclaration['scrollbarWidth'];
  prógObrazuKształtu: CSSStyleDeclaration['shapeImageThreshold'];
  marginesKształtu: CSSStyleDeclaration['shapeMargin'];
  opływanyKształt: CSSStyleDeclaration['shapeOutside'];
  renderowanieKształtów: CSSStyleDeclaration['shapeRendering'];
  kolorPunktuGradientu: CSSStyleDeclaration['stopColor'];
  kryciePunktuGradientu: CSSStyleDeclaration['stopOpacity'];
  obrysuj: CSSStyleDeclaration['stroke'];
  wzórKreskowaniaObrysu: CSSStyleDeclaration['strokeDasharray'];
  przesunięcieKreskowaniaObrysu: CSSStyleDeclaration['strokeDashoffset'];
  zakończenieLiniiObrysu: CSSStyleDeclaration['strokeLinecap'];
  łączenieLiniiObrysu: CSSStyleDeclaration['strokeLinejoin'];
  limitOstregoNarożnikaObrysu: CSSStyleDeclaration['strokeMiterlimit'];
  krycieObrysu: CSSStyleDeclaration['strokeOpacity'];
  szerokośćObrysu: CSSStyleDeclaration['strokeWidth'];
  rozmiarTabulacji: CSSStyleDeclaration['tabSize'];
  układTabeli: CSSStyleDeclaration['tableLayout'];
  wyrównanieTekstu: CSSStyleDeclaration['textAlign'];
  wyrównanieOstatniegoWiersza: CSSStyleDeclaration['textAlignLast'];
  zakotwiczenieTekstu: CSSStyleDeclaration['textAnchor'];
  ramkaTekstu: CSSStyleDeclaration['textBox'];
  krawędźRamkiTekstu: CSSStyleDeclaration['textBoxEdge'];
  przycięcieRamkiTekstu: CSSStyleDeclaration['textBoxTrim'];
  łączenieZnakówWPionie: CSSStyleDeclaration['textCombineUpright'];
  dekoracjaTekstu: CSSStyleDeclaration['textDecoration'];
  kolorDekoracjiTekstu: CSSStyleDeclaration['textDecorationColor'];
  liniaDekoracjiTekstu: CSSStyleDeclaration['textDecorationLine'];
  omijanieLiterPrzezDekorację: CSSStyleDeclaration['textDecorationSkipInk'];
  stylDekoracjiTekstu: CSSStyleDeclaration['textDecorationStyle'];
  grubośćDekoracjiTekstu: CSSStyleDeclaration['textDecorationThickness'];
  znakiWyróżnieniaTekstu: CSSStyleDeclaration['textEmphasis'];
  kolorZnakówWyróżnienia: CSSStyleDeclaration['textEmphasisColor'];
  pozycjaZnakówWyróżnienia: CSSStyleDeclaration['textEmphasisPosition'];
  stylZnakówWyróżnienia: CSSStyleDeclaration['textEmphasisStyle'];
  wcięcieTekstu: CSSStyleDeclaration['textIndent'];
  orientacjaTekstu: CSSStyleDeclaration['textOrientation'];
  przepełnienieTekstu: CSSStyleDeclaration['textOverflow'];
  renderowanieTekstu: CSSStyleDeclaration['textRendering'];
  cieńTekstu: CSSStyleDeclaration['textShadow'];
  przekształcenieTekstu: CSSStyleDeclaration['textTransform'];
  odsunięciePodkreślenia: CSSStyleDeclaration['textUnderlineOffset'];
  pozycjaPodkreślenia: CSSStyleDeclaration['textUnderlinePosition'];
  zawijanieTekstu: CSSStyleDeclaration['textWrap'];
  trybZawijaniaTekstu: CSSStyleDeclaration['textWrapMode'];
  stylZawijaniaTekstu: CSSStyleDeclaration['textWrapStyle'];
  góra: CSSStyleDeclaration['top'];
  obsługaDotyku: CSSStyleDeclaration['touchAction'];
  przekształcenie: CSSStyleDeclaration['transform'];
  ramkaPrzekształcenia: CSSStyleDeclaration['transformBox'];
  punktPrzekształcenia: CSSStyleDeclaration['transformOrigin'];
  stylPrzekształcenia: CSSStyleDeclaration['transformStyle'];
  przejście: CSSStyleDeclaration['transition'];
  zachowaniePrzejścia: CSSStyleDeclaration['transitionBehavior'];
  opóźnieniePrzejścia: CSSStyleDeclaration['transitionDelay'];
  czasTrwaniaPrzejścia: CSSStyleDeclaration['transitionDuration'];
  właściwośćPrzejścia: CSSStyleDeclaration['transitionProperty'];
  funkcjaCzasowaPrzejścia: CSSStyleDeclaration['transitionTimingFunction'];
  przesuń: CSSStyleDeclaration['translate'];
  dwukierunkowośćUnikodu: CSSStyleDeclaration['unicodeBidi'];
  zaznaczanieUżytkownika: CSSStyleDeclaration['userSelect'];
  efektWektorowy: CSSStyleDeclaration['vectorEffect'];
  wyrównaniePionowe: CSSStyleDeclaration['verticalAlign'];
  klasaPrzejściaWidoku: CSSStyleDeclaration['viewTransitionClass'];
  nazwaPrzejściaWidoku: CSSStyleDeclaration['viewTransitionName'];
  widoczność: CSSStyleDeclaration['visibility'];
  webkitWyrównanieZawartości: CSSStyleDeclaration['webkitAlignContent'];
  webkitWyrównanieElementów: CSSStyleDeclaration['webkitAlignItems'];
  webkitWyrównanieWłasne: CSSStyleDeclaration['webkitAlignSelf'];
  webkitAnimacja: CSSStyleDeclaration['webkitAnimation'];
  webkitOpóźnienieAnimacji: CSSStyleDeclaration['webkitAnimationDelay'];
  webkitKierunekAnimacji: CSSStyleDeclaration['webkitAnimationDirection'];
  webkitCzasTrwaniaAnimacji: CSSStyleDeclaration['webkitAnimationDuration'];
  webkitTrybWypełnieniaAnimacji: CSSStyleDeclaration['webkitAnimationFillMode'];
  webkitLiczbaPowtórzeńAnimacji: CSSStyleDeclaration['webkitAnimationIterationCount'];
  webkitNazwaAnimacji: CSSStyleDeclaration['webkitAnimationName'];
  webkitStanOdtwarzaniaAnimacji: CSSStyleDeclaration['webkitAnimationPlayState'];
  webkitFunkcjaCzasowaAnimacji: CSSStyleDeclaration['webkitAnimationTimingFunction'];
  webkitWygląd: CSSStyleDeclaration['webkitAppearance'];
  webkitWidocznośćTylnejŚciany: CSSStyleDeclaration['webkitBackfaceVisibility'];
  webkitPrzycinanieTła: CSSStyleDeclaration['webkitBackgroundClip'];
  webkitPoczątekTła: CSSStyleDeclaration['webkitBackgroundOrigin'];
  webkitRozmiarTła: CSSStyleDeclaration['webkitBackgroundSize'];
  webkitZaokrąglenieLewegoDolnegoRogu: CSSStyleDeclaration['webkitBorderBottomLeftRadius'];
  webkitZaokrągleniePrawegoDolnegoRogu: CSSStyleDeclaration['webkitBorderBottomRightRadius'];
  webkitZaokrąglenieObramowania: CSSStyleDeclaration['webkitBorderRadius'];
  webkitZaokrąglenieLewegoGórnegoRogu: CSSStyleDeclaration['webkitBorderTopLeftRadius'];
  webkitZaokrągleniePrawegoGórnegoRogu: CSSStyleDeclaration['webkitBorderTopRightRadius'];
  webkitWyrównanieRamki: CSSStyleDeclaration['webkitBoxAlign'];
  webkitElastycznośćRamki: CSSStyleDeclaration['webkitBoxFlex'];
  webkitGrupaKolejnościRamki: CSSStyleDeclaration['webkitBoxOrdinalGroup'];
  webkitOrientacjaRamki: CSSStyleDeclaration['webkitBoxOrient'];
  webkitRozmieszczenieRamki: CSSStyleDeclaration['webkitBoxPack'];
  webkitCieńRamki: CSSStyleDeclaration['webkitBoxShadow'];
  webkitSposóbWymiarowaniaRamki: CSSStyleDeclaration['webkitBoxSizing'];
  webkitFiltr: CSSStyleDeclaration['webkitFilter'];
  webkitElastyczność: CSSStyleDeclaration['webkitFlex'];
  webkitBazaElastyczna: CSSStyleDeclaration['webkitFlexBasis'];
  webkitKierunekElastyczny: CSSStyleDeclaration['webkitFlexDirection'];
  webkitPrzepływElastyczny: CSSStyleDeclaration['webkitFlexFlow'];
  webkitRozrostElastyczny: CSSStyleDeclaration['webkitFlexGrow'];
  webkitKurczenieElastyczne: CSSStyleDeclaration['webkitFlexShrink'];
  webkitZawijanieElastyczne: CSSStyleDeclaration['webkitFlexWrap'];
  webkitJustowanieZawartości: CSSStyleDeclaration['webkitJustifyContent'];
  webkitLimitWierszy: CSSStyleDeclaration['webkitLineClamp'];
  webkitMaska: CSSStyleDeclaration['webkitMask'];
  webkitObrazRamkiMaski: CSSStyleDeclaration['webkitMaskBoxImage'];
  webkitWysunięcieObrazuRamkiMaski: CSSStyleDeclaration['webkitMaskBoxImageOutset'];
  webkitPowtarzanieObrazuRamkiMaski: CSSStyleDeclaration['webkitMaskBoxImageRepeat'];
  webkitPodziałObrazuRamkiMaski: CSSStyleDeclaration['webkitMaskBoxImageSlice'];
  webkitŹródłoObrazuRamkiMaski: CSSStyleDeclaration['webkitMaskBoxImageSource'];
  webkitSzerokośćObrazuRamkiMaski: CSSStyleDeclaration['webkitMaskBoxImageWidth'];
  webkitPrzycinanieMaski: CSSStyleDeclaration['webkitMaskClip'];
  webkitSkładanieMaski: CSSStyleDeclaration['webkitMaskComposite'];
  webkitObrazMaski: CSSStyleDeclaration['webkitMaskImage'];
  webkitPoczątekMaski: CSSStyleDeclaration['webkitMaskOrigin'];
  webkitPozycjaMaski: CSSStyleDeclaration['webkitMaskPosition'];
  webkitPowtarzanieMaski: CSSStyleDeclaration['webkitMaskRepeat'];
  webkitRozmiarMaski: CSSStyleDeclaration['webkitMaskSize'];
  webkitKolejność: CSSStyleDeclaration['webkitOrder'];
  webkitPerspektywa: CSSStyleDeclaration['webkitPerspective'];
  webkitPunktPerspektywy: CSSStyleDeclaration['webkitPerspectiveOrigin'];
  webkitKolorWypełnieniaTekstu: CSSStyleDeclaration['webkitTextFillColor'];
  webkitDopasowanieRozmiaruTekstu: CSSStyleDeclaration['webkitTextSizeAdjust'];
  webkitObrysTekstu: CSSStyleDeclaration['webkitTextStroke'];
  webkitKolorObrysuTekstu: CSSStyleDeclaration['webkitTextStrokeColor'];
  webkitSzerokośćObrysuTekstu: CSSStyleDeclaration['webkitTextStrokeWidth'];
  webkitPrzekształcenie: CSSStyleDeclaration['webkitTransform'];
  webkitPunktPrzekształcenia: CSSStyleDeclaration['webkitTransformOrigin'];
  webkitStylPrzekształcenia: CSSStyleDeclaration['webkitTransformStyle'];
  webkitPrzejście: CSSStyleDeclaration['webkitTransition'];
  webkitOpóźnieniePrzejścia: CSSStyleDeclaration['webkitTransitionDelay'];
  webkitCzasTrwaniaPrzejścia: CSSStyleDeclaration['webkitTransitionDuration'];
  webkitWłaściwośćPrzejścia: CSSStyleDeclaration['webkitTransitionProperty'];
  webkitFunkcjaCzasowaPrzejścia: CSSStyleDeclaration['webkitTransitionTimingFunction'];
  webkitZaznaczanieUżytkownika: CSSStyleDeclaration['webkitUserSelect'];
  białeZnaki: CSSStyleDeclaration['whiteSpace'];
  zwijanieBiałychZnaków: CSSStyleDeclaration['whiteSpaceCollapse'];
  wdowy: CSSStyleDeclaration['widows'];
  szerokośćWłasna: CSSStyleDeclaration['width'];
  zapowiedźZmiany: CSSStyleDeclaration['willChange'];
  łamanieSłów: CSSStyleDeclaration['wordBreak'];
  odstępMiędzyWyrazami: CSSStyleDeclaration['wordSpacing'];
  zawijanieWyrazów: CSSStyleDeclaration['wordWrap'];
  trybPisania: CSSStyleDeclaration['writingMode'];
  kolejnośćWarstw: CSSStyleDeclaration['zIndex'];
  powiększenie: CSSStyleDeclaration['zoom'];
  pobierzPriorytetWłaściwości: CSSStyleDeclaration['getPropertyPriority'];
  pobierzWartośćWłaściwości: CSSStyleDeclaration['getPropertyValue'];
  elementNaPozycji: CSSStyleDeclaration['item'];
  usuńWłaściwość: CSSStyleDeclaration['removeProperty'];
  ustawWłaściwość: CSSStyleDeclaration['setProperty'];
}
interface CSSStyleRule {
  tekstSelektora: CSSStyleRule['selectorText'];
  styl: CSSStyleRule['style'];
  readonly mapaStylów: CSSStyleRule['styleMap'];
}
interface CSSStyleSheet {
  readonly regułyCSS: CSSStyleSheet['cssRules'];
  readonly regułaWłaściciel: CSSStyleSheet['ownerRule'];
  readonly linie: CSSStyleSheet['rules'];
  dodajRegułę: CSSStyleSheet['addRule'];
  skasujRegułę: CSSStyleSheet['deleteRule'];
  wstawRegułę: CSSStyleSheet['insertRule'];
  usuńRegułę: CSSStyleSheet['removeRule'];
  zastąp: CSSStyleSheet['replace'];
  zastąpSynchronicznie: CSSStyleSheet['replaceSync'];
}
interface CSSStyleValue {
  naCiąg: CSSStyleValue['toString'];
}
interface CSSTransformComponent {
  czy2D: CSSTransformComponent['is2D'];
  naMacierz: CSSTransformComponent['toMatrix'];
  naCiąg: CSSTransformComponent['toString'];
}
interface CSSTransformValue {
  readonly czy2D: CSSTransformValue['is2D'];
  readonly rozmiar: CSSTransformValue['length'];
  naMacierz: CSSTransformValue['toMatrix'];
  dlaKażdego: CSSTransformValue['forEach'];
  pary: CSSTransformValue['entries'];
  klucze: CSSTransformValue['keys'];
  wartości: CSSTransformValue['values'];
}
interface CSSTransition {
  readonly właściwośćPrzejścia: CSSTransition['transitionProperty'];
}
interface CSSTranslate {
  współrzędnaZ: CSSTranslate['z'];
}
interface CSSUnitValue {
  readonly jednostka: CSSUnitValue['unit'];
  wartość: CSSUnitValue['value'];
}
interface CSSUnparsedValue {
  readonly rozmiar: CSSUnparsedValue['length'];
  dlaKażdego: CSSUnparsedValue['forEach'];
  pary: CSSUnparsedValue['entries'];
  klucze: CSSUnparsedValue['keys'];
  wartości: CSSUnparsedValue['values'];
}
interface CSSVariableReferenceValue {
  readonly wartośćZastępcza: CSSVariableReferenceValue['fallback'];
  zmienna: CSSVariableReferenceValue['variable'];
}
interface CSSViewTransitionRule {
  readonly nawigacja: CSSViewTransitionRule['navigation'];
  readonly typy: CSSViewTransitionRule['types'];
}
interface Cache {
  dodaj: Cache['add'];
  dodajWszystkie: Cache['addAll'];
  // @tłumaczy delete
  skasuj(request: RequestInfo | URL, options?: (CacheQueryOptions | polskie.We_CacheQueryOptions)): Promise<boolean>;
  // @tłumaczy keys
  klucze(request?: RequestInfo | URL, options?: (CacheQueryOptions | polskie.We_CacheQueryOptions)): Promise<ReadonlyArray<Request>>;
  // @tłumaczy match
  dopasuj(request: RequestInfo | URL, options?: (CacheQueryOptions | polskie.We_CacheQueryOptions)): Promise<Response | undefined>;
  // @tłumaczy matchAll
  dopasujWszystkie(request?: RequestInfo | URL, options?: (CacheQueryOptions | polskie.We_CacheQueryOptions)): Promise<ReadonlyArray<Response>>;
  włóż: Cache['put'];
}
interface CacheStorage {
  skasuj: CacheStorage['delete'];
  ma: CacheStorage['has'];
  klucze: CacheStorage['keys'];
  // @tłumaczy match
  dopasuj(request: RequestInfo | URL, options?: (MultiCacheQueryOptions | polskie.We_MultiCacheQueryOptions)): Promise<Response | undefined>;
  otwórz: CacheStorage['open'];
}
interface CanvasCaptureMediaStreamTrack {
  readonly płótno: CanvasCaptureMediaStreamTrack['canvas'];
  zażądajKlatki: CanvasCaptureMediaStreamTrack['requestFrame'];
}
interface CanvasCompositing {
  globalnaAlfa: CanvasCompositing['globalAlpha'];
  globalnaOperacjaSkładania: CanvasCompositing['globalCompositeOperation'];
}
interface CanvasDrawImage {
  narysujObraz: CanvasDrawImage['drawImage'];
}
interface CanvasDrawPath {
  rozpocznijŚcieżkę: CanvasDrawPath['beginPath'];
  przytnijDoŚcieżki: CanvasDrawPath['clip'];
  wypełnij: CanvasDrawPath['fill'];
  czyPunktNaŚcieżce: CanvasDrawPath['isPointInPath'];
  czyPunktWObrysie: CanvasDrawPath['isPointInStroke'];
  obrysuj: CanvasDrawPath['stroke'];
}
interface CanvasFillStrokeStyles {
  stylWypełnienia: CanvasFillStrokeStyles['fillStyle'];
  stylObrysu: CanvasFillStrokeStyles['strokeStyle'];
  utwórzGradientStożkowy: CanvasFillStrokeStyles['createConicGradient'];
  utwórzGradientLiniowy: CanvasFillStrokeStyles['createLinearGradient'];
  utwórzWzorzec: CanvasFillStrokeStyles['createPattern'];
  utwórzGradientPromienisty: CanvasFillStrokeStyles['createRadialGradient'];
}
interface CanvasFilters {
  filtruj: CanvasFilters['filter'];
}
interface CanvasGradient {
  dodajPunktKoloru: CanvasGradient['addColorStop'];
}
interface CanvasImageData {
  // @tłumaczy createImageData
  utwórzDaneObrazu(sw: number, sh: number, settings?: (ImageDataSettings | polskie.We_ImageDataSettings)): ImageData;
  utwórzDaneObrazu(imageData: ImageData): ImageData;
  // @tłumaczy getImageData
  pobierzDaneObrazu(sx: number, sy: number, sw: number, sh: number, settings?: (ImageDataSettings | polskie.We_ImageDataSettings)): ImageData;
  wstawDaneObrazu: CanvasImageData['putImageData'];
}
interface CanvasImageSmoothing {
  wygładzanieObrazuWłączone: CanvasImageSmoothing['imageSmoothingEnabled'];
  jakośćWygładzaniaObrazu: CanvasImageSmoothing['imageSmoothingQuality'];
}
interface CanvasPath {
  łuk: CanvasPath['arc'];
  łukDo: CanvasPath['arcTo'];
  krzywaBezieraDo: CanvasPath['bezierCurveTo'];
  zamknijŚcieżkę: CanvasPath['closePath'];
  elipsa: CanvasPath['ellipse'];
  liniaDo: CanvasPath['lineTo'];
  przesuńDo: CanvasPath['moveTo'];
  krzywaKwadratowaDo: CanvasPath['quadraticCurveTo'];
  kształtProstokąta: CanvasPath['rect'];
  // @tłumaczy roundRect
  zaokrąglonyProstokąt(x: number, y: number, w: number, h: number, radii?: number | (DOMPointInit | polskie.We_DOMPointInit) | (number | (DOMPointInit | polskie.We_DOMPointInit))[]): void;
  zaokrąglonyProstokąt(x: number, y: number, w: number, h: number, radii?: number | (DOMPointInit | polskie.We_DOMPointInit) | Iterable<number | (DOMPointInit | polskie.We_DOMPointInit)>): void;
}
interface CanvasPathDrawingStyles {
  zakończenieLinii: CanvasPathDrawingStyles['lineCap'];
  przesunięcieKreskowania: CanvasPathDrawingStyles['lineDashOffset'];
  łączenieLinii: CanvasPathDrawingStyles['lineJoin'];
  szerokośćLinii: CanvasPathDrawingStyles['lineWidth'];
  limitOstregoNarożnika: CanvasPathDrawingStyles['miterLimit'];
  pobierzWzórKreskowania: CanvasPathDrawingStyles['getLineDash'];
  ustawWzórKreskowania: CanvasPathDrawingStyles['setLineDash'];
}
interface CanvasPattern {
  // @tłumaczy setTransform
  ustawPrzekształcenie(transform?: (DOMMatrix2DInit | polskie.We_DOMMatrix2DInit)): void;
}
interface CanvasRect {
  wyczyśćProstokąt: CanvasRect['clearRect'];
  wypełnijProstokąt: CanvasRect['fillRect'];
  obrysujProstokąt: CanvasRect['strokeRect'];
}
interface CanvasRenderingContext2D {
  readonly płótno: CanvasRenderingContext2D['canvas'];
}
interface CanvasSettings {
  // @tłumaczy getContextAttributes
  pobierzAtrybutyKontekstu(): (CanvasRenderingContext2DSettings & polskie.Wy_CanvasRenderingContext2DSettings);
}
interface CanvasShadowStyles {
  rozmycieCienia: CanvasShadowStyles['shadowBlur'];
  kolorCienia: CanvasShadowStyles['shadowColor'];
  przesunięcieCieniaX: CanvasShadowStyles['shadowOffsetX'];
  przesunięcieCieniaY: CanvasShadowStyles['shadowOffsetY'];
}
interface CanvasState {
  czyKontekstUtracony: CanvasState['isContextLost'];
  zresetuj: CanvasState['reset'];
  przywróć: CanvasState['restore'];
  zapiszStan: CanvasState['save'];
}
interface CanvasText {
  wypełnijTekst: CanvasText['fillText'];
  zmierzTekst: CanvasText['measureText'];
  obrysujTekst: CanvasText['strokeText'];
}
interface CanvasTextDrawingStyles {
  kierunek: CanvasTextDrawingStyles['direction'];
  czcionka: CanvasTextDrawingStyles['font'];
  kerningCzcionki: CanvasTextDrawingStyles['fontKerning'];
  rozciągnięcieCzcionki: CanvasTextDrawingStyles['fontStretch'];
  wariantKapitalików: CanvasTextDrawingStyles['fontVariantCaps'];
  odstępMiędzyLiterami: CanvasTextDrawingStyles['letterSpacing'];
  wyrównanieTekstu: CanvasTextDrawingStyles['textAlign'];
  liniaBazowaTekstu: CanvasTextDrawingStyles['textBaseline'];
  renderowanieTekstu: CanvasTextDrawingStyles['textRendering'];
  odstępMiędzyWyrazami: CanvasTextDrawingStyles['wordSpacing'];
}
interface CanvasTransform {
  pobierzPrzekształcenie: CanvasTransform['getTransform'];
  zresetujPrzekształcenie: CanvasTransform['resetTransform'];
  obróć: CanvasTransform['rotate'];
  skala: CanvasTransform['scale'];
  // @tłumaczy setTransform
  ustawPrzekształcenie(a: number, b: number, c: number, d: number, e: number, f: number): void;
  ustawPrzekształcenie(transform?: (DOMMatrix2DInit | polskie.We_DOMMatrix2DInit)): void;
  przekształcenie: CanvasTransform['transform'];
  przesuń: CanvasTransform['translate'];
}
interface CanvasUserInterface {
  narysujFokusJeśliTrzeba: CanvasUserInterface['drawFocusIfNeeded'];
}
interface CaretPosition {
  readonly przesunięcie: CaretPosition['offset'];
  readonly węzełPrzesunięcia: CaretPosition['offsetNode'];
  pobierzProstokątKlienta: CaretPosition['getClientRect'];
}
interface CharacterData {
  zawartośćDanych: CharacterData['data'];
  readonly rozmiar: CharacterData['length'];
  readonly dokumentWłaściciela: CharacterData['ownerDocument'];
  dołączDane: CharacterData['appendData'];
  skasujDane: CharacterData['deleteData'];
  wstawDane: CharacterData['insertData'];
  zastąpDane: CharacterData['replaceData'];
  fragmentDanych: CharacterData['substringData'];
  tekst: CharacterData['textContent'];
}
interface ChildNode {
  wstawPoSobie: ChildNode['after'];
  wstawPrzedSobą: ChildNode['before'];
  usuń: ChildNode['remove'];
  zastąp: ChildNode['replaceWith'];
}
interface Clipboard {
  odczytaj: Clipboard['read'];
  odczytajTekst: Clipboard['readText'];
  zapisz: Clipboard['write'];
  zapiszTekst: Clipboard['writeText'];
}
interface ClipboardEvent {
  readonly daneSchowka: ClipboardEvent['clipboardData'];
}
interface ClipboardItem {
  readonly stylPrezentacji: ClipboardItem['presentationStyle'];
  readonly typy: ClipboardItem['types'];
  pobierzTyp: ClipboardItem['getType'];
}
interface CloseEvent {
  readonly kodKlawisza: CloseEvent['code'];
  readonly powód: CloseEvent['reason'];
  readonly zamkniętoCzysto: CloseEvent['wasClean'];
}
interface CompositionEvent {
  readonly zawartośćDanych: CompositionEvent['data'];
  zainicjujZdarzenieKompozycji: CompositionEvent['initCompositionEvent'];
}
interface CompressionStream {
  readonly czytelny: CompressionStream['readable'];
  readonly zapisywalne: CompressionStream['writable'];
}
interface ConstantSourceNode {
  readonly przesunięcie: ConstantSourceNode['offset'];
}
interface ContentVisibilityAutoStateChangeEvent {
  readonly pominięty: ContentVisibilityAutoStateChangeEvent['skipped'];
}
interface ConvolverNode {
  bufor: ConvolverNode['buffer'];
  znormalizuj: ConvolverNode['normalize'];
}
interface CookieChangeEvent {
  // @tłumaczy changed
  readonly zmienione: ReadonlyArray<(CookieListItem & polskie.Wy_CookieListItem)>;
  // @tłumaczy deleted
  readonly skasowane: ReadonlyArray<(CookieListItem & polskie.Wy_CookieListItem)>;
}
interface CookieStore {
  przyZmianie: CookieStore['onchange'];
  // @tłumaczy delete
  skasuj(name: string): Promise<void>;
  skasuj(options: (CookieStoreDeleteOptions | polskie.We_CookieStoreDeleteOptions)): Promise<void>;
  // @tłumaczy get
  pobierz(name: string): Promise<(CookieListItem & polskie.Wy_CookieListItem) | null>;
  pobierz(options?: (CookieStoreGetOptions | polskie.We_CookieStoreGetOptions)): Promise<(CookieListItem & polskie.Wy_CookieListItem) | null>;
  // @tłumaczy getAll
  pobierzWszystkie(name: string): Promise<CookieList>;
  pobierzWszystkie(options?: (CookieStoreGetOptions | polskie.We_CookieStoreGetOptions)): Promise<CookieList>;
  // @tłumaczy set
  ustaw(name: string, value: string): Promise<void>;
  ustaw(options: (CookieInit | polskie.We_CookieInit)): Promise<void>;
}
interface CookieStoreManager {
  // @tłumaczy getSubscriptions
  pobierzSubskrypcje(): Promise<(CookieStoreGetOptions & polskie.Wy_CookieStoreGetOptions)[]>;
  // @tłumaczy subscribe
  zasubskrybuj(subscriptions: (CookieStoreGetOptions | polskie.We_CookieStoreGetOptions)[]): Promise<void>;
  zasubskrybuj(subscriptions: Iterable<(CookieStoreGetOptions | polskie.We_CookieStoreGetOptions)>): Promise<void>;
  // @tłumaczy unsubscribe
  anulujSubskrypcję(subscriptions: (CookieStoreGetOptions | polskie.We_CookieStoreGetOptions)[]): Promise<void>;
  anulujSubskrypcję(subscriptions: Iterable<(CookieStoreGetOptions | polskie.We_CookieStoreGetOptions)>): Promise<void>;
}
interface CountQueuingStrategy {
  readonly limitZapełnienia: CountQueuingStrategy['highWaterMark'];
  readonly rozmiar: CountQueuingStrategy['size'];
}
interface Credential {
  readonly rodzajZdarzenia: Credential['type'];
}
interface CredentialsContainer {
  // @tłumaczy create
  utwórz(options?: (CredentialCreationOptions | polskie.We_CredentialCreationOptions)): Promise<Credential | null>;
  // @tłumaczy get
  pobierz(options?: (CredentialRequestOptions | polskie.We_CredentialRequestOptions)): Promise<Credential | null>;
  zablokujCichyDostęp: CredentialsContainer['preventSilentAccess'];
  zapiszAtomowo: CredentialsContainer['store'];
}
interface Crypto {
  readonly niskopoziomowa: Crypto['subtle'];
  pobierzLosoweWartości: Crypto['getRandomValues'];
  losowyUUID: Crypto['randomUUID'];
}
interface CryptoKey {
  // @tłumaczy algorithm
  readonly algorytm: (KeyAlgorithm & polskie.Wy_KeyAlgorithm);
  readonly możnaWyodrębnić: CryptoKey['extractable'];
  readonly rodzajZdarzenia: CryptoKey['type'];
  readonly zastosowania: CryptoKey['usages'];
}
interface CustomElementRegistry {
  // @tłumaczy define
  zdefiniuj(name: string, constructor: CustomElementConstructor, options?: (ElementDefinitionOptions | polskie.We_ElementDefinitionOptions)): void;
  pobierz: CustomElementRegistry['get'];
  pobierzNazwę: CustomElementRegistry['getName'];
  uaktualnij: CustomElementRegistry['upgrade'];
  gdyZdefiniowany: CustomElementRegistry['whenDefined'];
}
interface CustomEvent<T = any> {
  readonly szczegół: CustomEvent<T>['detail'];
  zainicjujZdarzenieNiestandardowe: CustomEvent<T>['initCustomEvent'];
}
interface CustomStateSet {
  dlaKażdego: CustomStateSet['forEach'];
}
interface DOMException {
  readonly kodKlawisza: DOMException['code'];
  readonly komunikat: DOMException['message'];
  readonly nazwa: DOMException['name'];
  readonly BŁĄD_ROZMIARU_INDEKSU: DOMException['INDEX_SIZE_ERR'];
  readonly BŁĄD_ROZMIARU_DOMSTRING: DOMException['DOMSTRING_SIZE_ERR'];
  readonly BŁĄD_ŻĄDANIA_HIERARCHII: DOMException['HIERARCHY_REQUEST_ERR'];
  readonly BŁĄD_NIEWŁAŚCIWEGO_DOKUMENTU: DOMException['WRONG_DOCUMENT_ERR'];
  readonly BŁĄD_NIEDOZWOLONEGO_ZNAKU: DOMException['INVALID_CHARACTER_ERR'];
  readonly BŁĄD_DANE_NIEDOZWOLONE: DOMException['NO_DATA_ALLOWED_ERR'];
  readonly BŁĄD_MODYFIKACJA_NIEDOZWOLONA: DOMException['NO_MODIFICATION_ALLOWED_ERR'];
  readonly BŁĄD_NIE_ZNALEZIONO: DOMException['NOT_FOUND_ERR'];
  readonly BŁĄD_NIEOBSŁUGIWANE: DOMException['NOT_SUPPORTED_ERR'];
  readonly BŁĄD_ATRYBUTU_W_UŻYCIU: DOMException['INUSE_ATTRIBUTE_ERR'];
  readonly BŁĄD_NIEPOPRAWNEGO_STANU: DOMException['INVALID_STATE_ERR'];
  readonly BŁĄD_SKŁADNI: DOMException['SYNTAX_ERR'];
  readonly BŁĄD_NIEDOZWOLONEJ_MODYFIKACJI: DOMException['INVALID_MODIFICATION_ERR'];
  readonly BŁĄD_PRZESTRZENI_NAZW: DOMException['NAMESPACE_ERR'];
  readonly BŁĄD_NIEDOZWOLONEGO_DOSTĘPU: DOMException['INVALID_ACCESS_ERR'];
  readonly BŁĄD_WALIDACJI: DOMException['VALIDATION_ERR'];
  readonly BŁĄD_NIEZGODNOŚCI_TYPU: DOMException['TYPE_MISMATCH_ERR'];
  readonly BŁĄD_BEZPIECZEŃSTWA: DOMException['SECURITY_ERR'];
  readonly BŁĄD_SIECI: DOMException['NETWORK_ERR'];
  readonly BŁĄD_PRZERWANIA: DOMException['ABORT_ERR'];
  readonly BŁĄD_NIEZGODNOŚCI_URL: DOMException['URL_MISMATCH_ERR'];
  readonly BŁĄD_PRZEKROCZONY_LIMIT: DOMException['QUOTA_EXCEEDED_ERR'];
  readonly BŁĄD_LIMITU_CZASU: DOMException['TIMEOUT_ERR'];
  readonly BŁĄD_NIEPOPRAWNEGO_TYPU_WĘZŁA: DOMException['INVALID_NODE_TYPE_ERR'];
  readonly BŁĄD_KLONOWANIA_DANYCH: DOMException['DATA_CLONE_ERR'];
}
interface DOMImplementation {
  utwórzDokument: DOMImplementation['createDocument'];
  utwórzTypDokumentu: DOMImplementation['createDocumentType'];
  utwórzDokumentHTML: DOMImplementation['createHTMLDocument'];
  maFunkcję: DOMImplementation['hasFeature'];
}
interface DOMMatrix {
  odwróćWMiejscu: DOMMatrix['invertSelf'];
  // @tłumaczy multiplySelf
  pomnóżWMiejscu(other?: (DOMMatrixInit | polskie.We_DOMMatrixInit)): DOMMatrix;
  // @tłumaczy preMultiplySelf
  pomnóżZLewejWMiejscu(other?: (DOMMatrixInit | polskie.We_DOMMatrixInit)): DOMMatrix;
  obróćWokółOsiWMiejscu: DOMMatrix['rotateAxisAngleSelf'];
  obróćWedługWektoraWMiejscu: DOMMatrix['rotateFromVectorSelf'];
  obróćWMiejscu: DOMMatrix['rotateSelf'];
  skaluj3dWMiejscu: DOMMatrix['scale3dSelf'];
  skalujWMiejscu: DOMMatrix['scaleSelf'];
  ustawWartośćMacierzy: DOMMatrix['setMatrixValue'];
  pochylXWMiejscu: DOMMatrix['skewXSelf'];
  pochylYWMiejscu: DOMMatrix['skewYSelf'];
  przesuńWMiejscu: DOMMatrix['translateSelf'];
}
interface DOMMatrixReadOnly {
  readonly czy2D: DOMMatrixReadOnly['is2D'];
  readonly czyTożsamość: DOMMatrixReadOnly['isIdentity'];
  odbijWPoziomie: DOMMatrixReadOnly['flipX'];
  odbijWPionie: DOMMatrixReadOnly['flipY'];
  odwrotność: DOMMatrixReadOnly['inverse'];
  // @tłumaczy multiply
  pomnóżMacierz(other?: (DOMMatrixInit | polskie.We_DOMMatrixInit)): DOMMatrix;
  obróć: DOMMatrixReadOnly['rotate'];
  obróćWokółOsi: DOMMatrixReadOnly['rotateAxisAngle'];
  obróćWedługWektora: DOMMatrixReadOnly['rotateFromVector'];
  skala: DOMMatrixReadOnly['scale'];
  skaluj3d: DOMMatrixReadOnly['scale3d'];
  skalujNierównomiernie: DOMMatrixReadOnly['scaleNonUniform'];
  pochylX: DOMMatrixReadOnly['skewX'];
  pochylY: DOMMatrixReadOnly['skewY'];
  naTablicęFloat32: DOMMatrixReadOnly['toFloat32Array'];
  naTablicęFloat64: DOMMatrixReadOnly['toFloat64Array'];
  naJSON: DOMMatrixReadOnly['toJSON'];
  // @tłumaczy transformPoint
  przekształćPunkt(point?: (DOMPointInit | polskie.We_DOMPointInit)): DOMPoint;
  przesuń: DOMMatrixReadOnly['translate'];
  naCiąg: DOMMatrixReadOnly['toString'];
}
interface DOMParser {
  parsujZCiągu: DOMParser['parseFromString'];
}
interface DOMPoint {
  współrzędnaZ: DOMPoint['z'];
}
interface DOMPointReadOnly {
  readonly współrzędnaZ: DOMPointReadOnly['z'];
  // @tłumaczy matrixTransform
  przekształćMacierzą(matrix?: (DOMMatrixInit | polskie.We_DOMMatrixInit)): DOMPoint;
  naJSON: DOMPointReadOnly['toJSON'];
}
interface DOMQuad {
  pobierzGranice: DOMQuad['getBounds'];
  naJSON: DOMQuad['toJSON'];
}
interface DOMRect {
  wysokośćWłasna: DOMRect['height'];
  szerokośćWłasna: DOMRect['width'];
}
interface DOMRectList {
  readonly rozmiar: DOMRectList['length'];
  elementNaPozycji: DOMRectList['item'];
}
interface DOMRectReadOnly {
  readonly dół: DOMRectReadOnly['bottom'];
  readonly wysokośćWłasna: DOMRectReadOnly['height'];
  readonly lewo: DOMRectReadOnly['left'];
  readonly prawo: DOMRectReadOnly['right'];
  readonly góra: DOMRectReadOnly['top'];
  readonly szerokośćWłasna: DOMRectReadOnly['width'];
  naJSON: DOMRectReadOnly['toJSON'];
}
interface DOMStringList {
  readonly rozmiar: DOMStringList['length'];
  zawiera: DOMStringList['contains'];
  elementNaPozycji: DOMStringList['item'];
}
interface DOMTokenList {
  wartość: DOMTokenList['value'];
  naCiąg: DOMTokenList['toString'];
  elementNaPozycji: DOMTokenList['item'];
  czyObsługuje: DOMTokenList['supports'];
  dlaKażdego: DOMTokenList['forEach'];
  pary: DOMTokenList['entries'];
  klucze: DOMTokenList['keys'];
  wartości: DOMTokenList['values'];
}
interface DataTransfer {
  efektUpuszczenia: DataTransfer['dropEffect'];
  dozwoloneEfekty: DataTransfer['effectAllowed'];
  readonly pliki: DataTransfer['files'];
  readonly elementy: DataTransfer['items'];
  readonly typy: DataTransfer['types'];
  wyczyśćDane: DataTransfer['clearData'];
  pobierzDane: DataTransfer['getData'];
  ustawDane: DataTransfer['setData'];
  ustawObrazPrzeciągania: DataTransfer['setDragImage'];
}
interface DataTransferItem {
  readonly rodzaj: DataTransferItem['kind'];
  readonly rodzajZdarzenia: DataTransferItem['type'];
  pobierzJakoPlik: DataTransferItem['getAsFile'];
  pobierzJakoCiąg: DataTransferItem['getAsString'];
  webkitPobierzJakoWpis: DataTransferItem['webkitGetAsEntry'];
}
interface DataTransferItemList {
  readonly rozmiar: DataTransferItemList['length'];
  dodaj: DataTransferItemList['add'];
  wyczyść: DataTransferItemList['clear'];
  usuń: DataTransferItemList['remove'];
}
interface DecompressionStream {
  readonly czytelny: DecompressionStream['readable'];
  readonly zapisywalne: DecompressionStream['writable'];
}
interface DelayNode {
  readonly czasOpóźnienia: DelayNode['delayTime'];
}
interface DeviceMotionEvent {
  // @tłumaczy acceleration
  readonly przyspieszenie: (DeviceMotionEventAcceleration & polskie.Wy_DeviceMotionEventAcceleration) | null;
  // @tłumaczy accelerationIncludingGravity
  readonly przyspieszenieZGrawitacją: (DeviceMotionEventAcceleration & polskie.Wy_DeviceMotionEventAcceleration) | null;
  readonly odstępCzasu: DeviceMotionEvent['interval'];
  // @tłumaczy rotationRate
  readonly szybkośćObrotu: (DeviceMotionEventRotationRate & polskie.Wy_DeviceMotionEventRotationRate) | null;
}
interface DeviceOrientationEvent {
  readonly bezwzględny: DeviceOrientationEvent['absolute'];
  readonly alfa: DeviceOrientationEvent['alpha'];
}
interface Document {
  kolorAktywnychOdnośników: Document['alinkColor'];
  readonly wszystkie: Document['all'];
  readonly kotwice: Document['anchors'];
  readonly aplety: Document['applets'];
  kolorTłaHTML: Document['bgColor'];
  readonly zestawZnaków: Document['characterSet'];
  readonly kodowanieZnaków: Document['charset'];
  readonly trybZgodności: Document['compatMode'];
  readonly typZawartości: Document['contentType'];
  readonly bieżącySkrypt: Document['currentScript'];
  readonly widokDomyślny: Document['defaultView'];
  trybProjektowania: Document['designMode'];
  obejrzyj: Document['dir'];
  readonly typDokumentu: Document['doctype'];
  readonly uriDokumentu: Document['documentURI'];
  domena: Document['domain'];
  readonly osadzenia: Document['embeds'];
  kolorTekstuDokumentu: Document['fgColor'];
  readonly formularze: Document['forms'];
  readonly dyrektywaFragmentu: Document['fragmentDirective'];
  readonly pełnyEkran: Document['fullscreen'];
  readonly pełnyEkranWłączony: Document['fullscreenEnabled'];
  readonly ukryty: Document['hidden'];
  readonly obrazy: Document['images'];
  readonly implementacja: Document['implementation'];
  readonly kodowanieWejściowe: Document['inputEncoding'];
  readonly ostatniaModyfikacja: Document['lastModified'];
  kolorOdnośników: Document['linkColor'];
  readonly odnośniki: Document['links'];
  lokalizacja: Document['location'];
  przyZmianiePełnegoEkranu: Document['onfullscreenchange'];
  przyBłędziePełnegoEkranu: Document['onfullscreenerror'];
  przyZmianieBlokadyWskaźnika: Document['onpointerlockchange'];
  przyBłędzieBlokadyWskaźnika: Document['onpointerlockerror'];
  przyZmianieStanuGotowości: Document['onreadystatechange'];
  przyZmianieWidoczności: Document['onvisibilitychange'];
  readonly dokumentWłaściciela: Document['ownerDocument'];
  readonly obrazWObrazieWłączony: Document['pictureInPictureEnabled'];
  readonly wtyczki: Document['plugins'];
  readonly stanGotowości: Document['readyState'];
  readonly stronaOdsyłająca: Document['referrer'];
  readonly elementGłówny: Document['rootElement'];
  readonly skrypty: Document['scripts'];
  readonly elementPrzewijany: Document['scrollingElement'];
  readonly ośCzasu: Document['timeline'];
  readonly stanWidoczności: Document['visibilityState'];
  kolorOdwiedzonychOdnośników: Document['vlinkColor'];
  przyjmijWęzeł: Document['adoptNode'];
  przechwytujZdarzenia: Document['captureEvents'];
  // @tłumaczy caretPositionFromPoint
  pozycjaKursoraZPunktu(x: number, y: number, options?: (CaretPositionFromPointOptions | polskie.We_CaretPositionFromPointOptions)): CaretPosition | null;
  zakresKursoraZPunktu: Document['caretRangeFromPoint'];
  wyczyść: Document['clear'];
  zamknij: Document['close'];
  utwórzAtrybut: Document['createAttribute'];
  utwórzAtrybutNS: Document['createAttributeNS'];
  utwórzSekcjęCDATA: Document['createCDATASection'];
  utwórzKomentarz: Document['createComment'];
  utwórzZdarzenie: Document['createEvent'];
  utwórzIteratorWęzłów: Document['createNodeIterator'];
  utwórzInstrukcjęPrzetwarzania: Document['createProcessingInstruction'];
  utwórzZakres: Document['createRange'];
  utwórzWędrowcaDrzewa: Document['createTreeWalker'];
  wykonajPolecenie: Document['execCommand'];
  wyjdźZPełnegoEkranu: Document['exitFullscreen'];
  wyjdźZObrazuWObrazie: Document['exitPictureInPicture'];
  zwolnijBlokadęWskaźnika: Document['exitPointerLock'];
  znajdźPoNazwie: Document['getElementsByName'];
  znajdźPoZnacznikuNS: Document['getElementsByTagNameNS'];
  pobierzZaznaczenie: Document['getSelection'];
  maFokus: Document['hasFocus'];
  maDostępDoPamięci: Document['hasStorageAccess'];
  // @tłumaczy importNode
  zaimportujWęzeł<T extends Node>(node: T, options?: boolean | (ImportNodeOptions | polskie.We_ImportNodeOptions)): T;
  otwórz: Document['open'];
  czyPolecenieDostępne: Document['queryCommandEnabled'];
  czyPolecenieNieokreślone: Document['queryCommandIndeterm'];
  stanPolecenia: Document['queryCommandState'];
  czyPolecenieObsługiwane: Document['queryCommandSupported'];
  wartośćPolecenia: Document['queryCommandValue'];
  zwolnijZdarzenia: Document['releaseEvents'];
  poprośODostępDoPamięci: Document['requestStorageAccess'];
  // @tłumaczy startViewTransition
  rozpocznijPrzejścieWidoku(callbackOptions?: ViewTransitionUpdateCallback | (StartViewTransitionOptions | polskie.We_StartViewTransitionOptions)): ViewTransition;
  zapisz: Document['write'];
  zapiszWiersz: Document['writeln'];
  readonly tekst: Document['textContent'];
}
interface DocumentFragment {
  readonly dokumentWłaściciela: DocumentFragment['ownerDocument'];
  znajdźPoId: DocumentFragment['getElementById'];
  tekst: DocumentFragment['textContent'];
}
interface DocumentOrShadowRoot {
  readonly aktywnyElement: DocumentOrShadowRoot['activeElement'];
  przyjęteArkuszeStylów: DocumentOrShadowRoot['adoptedStyleSheets'];
  readonly elementPełnoekranowy: DocumentOrShadowRoot['fullscreenElement'];
  readonly elementObrazuWObrazie: DocumentOrShadowRoot['pictureInPictureElement'];
  readonly elementBlokadyWskaźnika: DocumentOrShadowRoot['pointerLockElement'];
  readonly arkuszeStylów: DocumentOrShadowRoot['styleSheets'];
  elementZPunktu: DocumentOrShadowRoot['elementFromPoint'];
  elementyZPunktu: DocumentOrShadowRoot['elementsFromPoint'];
  pobierzAnimacje: DocumentOrShadowRoot['getAnimations'];
}
interface DocumentType {
  readonly nazwa: DocumentType['name'];
  readonly dokumentWłaściciela: DocumentType['ownerDocument'];
  readonly identyfikatorPubliczny: DocumentType['publicId'];
  readonly identyfikatorSystemowy: DocumentType['systemId'];
  readonly tekst: DocumentType['textContent'];
}
interface DragEvent {
  readonly przesyłDanych: DragEvent['dataTransfer'];
}
interface DynamicsCompressorNode {
  readonly atak: DynamicsCompressorNode['attack'];
  readonly kolanoCharakterystyki: DynamicsCompressorNode['knee'];
  readonly współczynnik: DynamicsCompressorNode['ratio'];
  readonly redukcja: DynamicsCompressorNode['reduction'];
  readonly wybrzmiewanie: DynamicsCompressorNode['release'];
  readonly próg: DynamicsCompressorNode['threshold'];
}
interface Element {
  readonly lewyKlienta: Element['clientLeft'];
  readonly górnyKlienta: Element['clientTop'];
  readonly bieżącePowiększenieCSS: Element['currentCSSZoom'];
  readonly nazwaLokalna: Element['localName'];
  readonly uriPrzestrzeniNazw: Element['namespaceURI'];
  przyZmianiePełnegoEkranu: Element['onfullscreenchange'];
  przyBłędziePełnegoEkranu: Element['onfullscreenerror'];
  readonly dokumentWłaściciela: Element['ownerDocument'];
  część: Element['part'];
  readonly przedrostek: Element['prefix'];
  readonly korzeńCienia: Element['shadowRoot'];
  szczelina: Element['slot'];
  // @tłumaczy attachShadow
  dołączDrzewoCienia(init: (ShadowRootInit | polskie.We_ShadowRootInit)): ShadowRoot;
  // @tłumaczy checkVisibility
  sprawdźWidoczność(options?: (CheckVisibilityOptions | polskie.We_CheckVisibilityOptions)): boolean;
  obliczonaMapaStylów: Element['computedStyleMap'];
  pobierzAtrybutNS: Element['getAttributeNS'];
  pobierzNazwyAtrybutów: Element['getAttributeNames'];
  pobierzWęzełAtrybutu: Element['getAttributeNode'];
  pobierzWęzełAtrybutuNS: Element['getAttributeNodeNS'];
  pobierzProstokątyKlienta: Element['getClientRects'];
  znajdźPoZnacznikuNS: Element['getElementsByTagNameNS'];
  // @tłumaczy getHTML
  pobierzHTML(options?: (GetHTMLOptions | polskie.We_GetHTMLOptions)): string;
  maAtrybutNS: Element['hasAttributeNS'];
  maAtrybuty: Element['hasAttributes'];
  maPrzechwycenieWskaźnika: Element['hasPointerCapture'];
  wstawTekst: Element['insertAdjacentText'];
  zwolnijPrzechwycenieWskaźnika: Element['releasePointerCapture'];
  usuńAtrybutNS: Element['removeAttributeNS'];
  usuńWęzełAtrybutu: Element['removeAttributeNode'];
  // @tłumaczy requestFullscreen
  włączPełnyEkran(options?: (FullscreenOptions | polskie.We_FullscreenOptions)): Promise<void>;
  // @tłumaczy requestPointerLock
  zablokujWskaźnik(options?: (PointerLockOptions | polskie.We_PointerLockOptions)): Promise<void>;
  ustawAtrybutNS: Element['setAttributeNS'];
  ustawWęzełAtrybutu: Element['setAttributeNode'];
  ustawWęzełAtrybutuNS: Element['setAttributeNodeNS'];
  ustawHTMLBezOchrony: Element['setHTMLUnsafe'];
  przechwyćWskaźnik: Element['setPointerCapture'];
  webkitPasuje: Element['webkitMatchesSelector'];
  tekst: Element['textContent'];
}
interface ElementCSSInlineStyle {
  readonly mapaStylówAtrybutu: ElementCSSInlineStyle['attributeStyleMap'];
  styl: ElementCSSInlineStyle['style'];
}
interface ElementContentEditable {
  edytowalnaZawartość: ElementContentEditable['contentEditable'];
  podpowiedźKlawiszaEnter: ElementContentEditable['enterKeyHint'];
  trybWprowadzania: ElementContentEditable['inputMode'];
  readonly czyZawartośćEdytowalna: ElementContentEditable['isContentEditable'];
}
interface ElementInternals {
  readonly formularz: ElementInternals['form'];
  readonly etykiety: ElementInternals['labels'];
  readonly korzeńCienia: ElementInternals['shadowRoot'];
  readonly stany: ElementInternals['states'];
  readonly komunikatWalidacji: ElementInternals['validationMessage'];
  readonly stanPoprawności: ElementInternals['validity'];
  readonly czyPodlegaWalidacji: ElementInternals['willValidate'];
  sprawdźPoprawność: ElementInternals['checkValidity'];
  zgłośPoprawność: ElementInternals['reportValidity'];
  ustawWartośćFormularza: ElementInternals['setFormValue'];
  // @tłumaczy setValidity
  ustawPoprawność(flags?: (ValidityStateFlags | polskie.We_ValidityStateFlags), message?: string, anchor?: HTMLElement): void;
}
interface EncodedAudioChunk {
  readonly długośćBajtów: EncodedAudioChunk['byteLength'];
  readonly czasTrwania: EncodedAudioChunk['duration'];
  readonly sygnaturaCzasowa: EncodedAudioChunk['timestamp'];
  readonly rodzajZdarzenia: EncodedAudioChunk['type'];
  kopiujDo: EncodedAudioChunk['copyTo'];
}
interface EncodedVideoChunk {
  readonly długośćBajtów: EncodedVideoChunk['byteLength'];
  readonly czasTrwania: EncodedVideoChunk['duration'];
  readonly sygnaturaCzasowa: EncodedVideoChunk['timestamp'];
  readonly rodzajZdarzenia: EncodedVideoChunk['type'];
  kopiujDo: EncodedVideoChunk['copyTo'];
}
interface ErrorEvent {
  readonly numerKolumnyBłędu: ErrorEvent['colno'];
  readonly błąd: ErrorEvent['error'];
  readonly nazwaPliku: ErrorEvent['filename'];
  readonly numerWierszaBłędu: ErrorEvent['lineno'];
  readonly komunikat: ErrorEvent['message'];
}
interface Event {
  readonly propagujeSięWGórę: Event['bubbles'];
  anulujBąbelkowanie: Event['cancelBubble'];
  readonly możnaAnulować: Event['cancelable'];
  readonly przekraczaGraniceCienia: Event['composed'];
  readonly fazaZdarzenia: Event['eventPhase'];
  readonly czyZaufane: Event['isTrusted'];
  wartośćZwrotna: Event['returnValue'];
  readonly elementŹródłowy: Event['srcElement'];
  readonly znacznikCzasu: Event['timeStamp'];
  ścieżkaPropagacji: Event['composedPath'];
  zainicjujZdarzenie: Event['initEvent'];
  readonly BRAK: Event['NONE'];
  readonly FAZA_PRZECHWYTYWANIA: Event['CAPTURING_PHASE'];
  readonly U_CELU: Event['AT_TARGET'];
  readonly FAZA_BĄBELKOWANIA: Event['BUBBLING_PHASE'];
}
interface EventCounts {
  dlaKażdego: EventCounts['forEach'];
}
interface EventSource {
  przyBłędzie: EventSource['onerror'];
  przyWiadomości: EventSource['onmessage'];
  przyOtwarciu: EventSource['onopen'];
  readonly stanGotowości: EventSource['readyState'];
  readonly zDanymiUwierzytelniającymi: EventSource['withCredentials'];
  zamknij: EventSource['close'];
  readonly ŁĄCZENIE: EventSource['CONNECTING'];
  readonly OTWARTE: EventSource['OPEN'];
  readonly ZAMKNIĘTE: EventSource['CLOSED'];
}
interface External {
  DodajDostawcęWyszukiwania: External['AddSearchProvider'];
  CzyDostawcaWyszukiwaniaZainstalowany: External['IsSearchProviderInstalled'];
}
interface File {
  readonly ostatniaModyfikacja: File['lastModified'];
  readonly nazwa: File['name'];
  readonly webkitŚcieżkaWzględna: File['webkitRelativePath'];
}
interface FileList {
  readonly rozmiar: FileList['length'];
  elementNaPozycji: FileList['item'];
}
interface FileReader {
  readonly błąd: FileReader['error'];
  gdyPrzerwano: FileReader['onabort'];
  przyBłędzie: FileReader['onerror'];
  przyZaładowaniu: FileReader['onload'];
  przyKońcuŁadowania: FileReader['onloadend'];
  przyPoczątkuŁadowania: FileReader['onloadstart'];
  przyPostępie: FileReader['onprogress'];
  readonly stanGotowości: FileReader['readyState'];
  readonly wynik: FileReader['result'];
  przerwij: FileReader['abort'];
  odczytajJakoBuforTablicy: FileReader['readAsArrayBuffer'];
  odczytajJakoCiągBinarny: FileReader['readAsBinaryString'];
  odczytajJakoURLDanych: FileReader['readAsDataURL'];
  odczytajJakoTekst: FileReader['readAsText'];
  readonly PUSTY: FileReader['EMPTY'];
  readonly ŁADOWANIE: FileReader['LOADING'];
  readonly GOTOWE: FileReader['DONE'];
}
interface FileSystem {
  readonly nazwa: FileSystem['name'];
  readonly korzeńWędrówki: FileSystem['root'];
}
interface FileSystemDirectoryEntry {
  utwórzCzytnik: FileSystemDirectoryEntry['createReader'];
  // @tłumaczy getDirectory
  pobierzKatalog(path?: string | null, options?: (FileSystemFlags | polskie.We_FileSystemFlags), successCallback?: FileSystemEntryCallback, errorCallback?: ErrorCallback): void;
  // @tłumaczy getFile
  pobierzPlik(path?: string | null, options?: (FileSystemFlags | polskie.We_FileSystemFlags), successCallback?: FileSystemEntryCallback, errorCallback?: ErrorCallback): void;
}
interface FileSystemDirectoryHandle {
  readonly rodzaj: FileSystemDirectoryHandle['kind'];
  // @tłumaczy getDirectoryHandle
  pobierzUchwytKatalogu(name: string, options?: (FileSystemGetDirectoryOptions | polskie.We_FileSystemGetDirectoryOptions)): Promise<FileSystemDirectoryHandle>;
  // @tłumaczy getFileHandle
  pobierzUchwytPliku(name: string, options?: (FileSystemGetFileOptions | polskie.We_FileSystemGetFileOptions)): Promise<FileSystemFileHandle>;
  // @tłumaczy removeEntry
  usuńWpis(name: string, options?: (FileSystemRemoveOptions | polskie.We_FileSystemRemoveOptions)): Promise<void>;
  spełniona: FileSystemDirectoryHandle['resolve'];
  pary: FileSystemDirectoryHandle['entries'];
  klucze: FileSystemDirectoryHandle['keys'];
  wartości: FileSystemDirectoryHandle['values'];
}
interface FileSystemDirectoryReader {
  odczytajWpisy: FileSystemDirectoryReader['readEntries'];
}
interface FileSystemEntry {
  readonly systemPlików: FileSystemEntry['filesystem'];
  readonly pełnaŚcieżka: FileSystemEntry['fullPath'];
  readonly czyKatalog: FileSystemEntry['isDirectory'];
  readonly czyPlik: FileSystemEntry['isFile'];
  readonly nazwa: FileSystemEntry['name'];
  pobierzKatalogNadrzędny: FileSystemEntry['getParent'];
}
interface FileSystemFileEntry {
  plik: FileSystemFileEntry['file'];
}
interface FileSystemFileHandle {
  readonly rodzaj: FileSystemFileHandle['kind'];
  // @tłumaczy createWritable
  utwórzStrumieńZapisu(options?: (FileSystemCreateWritableOptions | polskie.We_FileSystemCreateWritableOptions)): Promise<FileSystemWritableFileStream>;
  pobierzPlik: FileSystemFileHandle['getFile'];
}
interface FileSystemHandle {
  readonly rodzaj: FileSystemHandle['kind'];
  readonly nazwa: FileSystemHandle['name'];
  czyTenSamWpis: FileSystemHandle['isSameEntry'];
}
interface FileSystemWritableFileStream {
  przeskocz: FileSystemWritableFileStream['seek'];
  skróć: FileSystemWritableFileStream['truncate'];
  // @tłumaczy write
  zapisz(data: (FileSystemWriteChunkType | polskie.We_WriteParams)): Promise<void>;
}
interface FocusEvent {
  readonly powiązanyCel: FocusEvent['relatedTarget'];
}
interface FontFace {
  nadpisanieWznosu: FontFace['ascentOverride'];
  nadpisanieZejścia: FontFace['descentOverride'];
  wyświetlanie: FontFace['display'];
  rodzina: FontFace['family'];
  ustawieniaFunkcji: FontFace['featureSettings'];
  nadpisanieInterlinii: FontFace['lineGapOverride'];
  readonly załadowany: FontFace['loaded'];
  rozciągnięcie: FontFace['stretch'];
  styl: FontFace['style'];
  zakresUnikodu: FontFace['unicodeRange'];
  grubość: FontFace['weight'];
  załaduj: FontFace['load'];
}
interface FontFaceSet {
  przyŁadowaniu: FontFaceSet['onloading'];
  przyZakończeniuŁadowania: FontFaceSet['onloadingdone'];
  przyBłędzieŁadowania: FontFaceSet['onloadingerror'];
  readonly gotowość: FontFaceSet['ready'];
  sprawdź: FontFaceSet['check'];
  załaduj: FontFaceSet['load'];
  dlaKażdego: FontFaceSet['forEach'];
}
interface FontFaceSetLoadEvent {
  readonly krojeCzcionek: FontFaceSetLoadEvent['fontfaces'];
}
interface FontFaceSource {
  readonly czcionki: FontFaceSource['fonts'];
}
interface FormData {
  dołącz: FormData['append'];
  skasuj: FormData['delete'];
  pobierz: FormData['get'];
  pobierzWszystkie: FormData['getAll'];
  ma: FormData['has'];
  ustaw: FormData['set'];
  dlaKażdego: FormData['forEach'];
  pary: FormData['entries'];
  klucze: FormData['keys'];
  wartości: FormData['values'];
}
interface FormDataEvent {
  readonly daneFormularza: FormDataEvent['formData'];
}
interface GPUError {
  readonly komunikat: GPUError['message'];
}
interface GainNode {
  readonly wzmocnienie: GainNode['gain'];
}
interface Gamepad {
  readonly osie: Gamepad['axes'];
  readonly przyciski: Gamepad['buttons'];
  readonly podłączony: Gamepad['connected'];
  readonly numerIndeksu: Gamepad['index'];
  readonly mapowanie: Gamepad['mapping'];
  readonly sygnaturaCzasowa: Gamepad['timestamp'];
  readonly siłownikWibracji: Gamepad['vibrationActuator'];
}
interface GamepadButton {
  readonly czyWciśnięty: GamepadButton['pressed'];
  readonly czyDotknięty: GamepadButton['touched'];
  readonly wartość: GamepadButton['value'];
}
interface GamepadEvent {
  readonly kontrolerGier: GamepadEvent['gamepad'];
}
interface GamepadHapticActuator {
  // @tłumaczy playEffect
  odtwórzEfekt(type: GamepadHapticEffectType, params?: (GamepadEffectParameters | polskie.We_GamepadEffectParameters)): Promise<GamepadHapticsResult>;
  zresetuj: GamepadHapticActuator['reset'];
}
interface GenericTransformStream {
  readonly czytelny: GenericTransformStream['readable'];
  readonly zapisywalne: GenericTransformStream['writable'];
}
interface Geolocation {
  przestańŚledzić: Geolocation['clearWatch'];
  // @tłumaczy getCurrentPosition
  pobierzBieżącąPozycję(successCallback: PositionCallback, errorCallback?: PositionErrorCallback | null, options?: (PositionOptions | polskie.We_PositionOptions)): void;
  // @tłumaczy watchPosition
  śledźPozycję(successCallback: PositionCallback, errorCallback?: PositionErrorCallback | null, options?: (PositionOptions | polskie.We_PositionOptions)): number;
}
interface GeolocationCoordinates {
  readonly dokładność: GeolocationCoordinates['accuracy'];
  readonly wysokośćNadPoziomemMorza: GeolocationCoordinates['altitude'];
  readonly dokładnośćWysokości: GeolocationCoordinates['altitudeAccuracy'];
  readonly kurs: GeolocationCoordinates['heading'];
  readonly szerokośćGeograficzna: GeolocationCoordinates['latitude'];
  readonly długośćGeograficzna: GeolocationCoordinates['longitude'];
  readonly prędkość: GeolocationCoordinates['speed'];
  naJSON: GeolocationCoordinates['toJSON'];
}
interface GeolocationPosition {
  readonly współrzędne: GeolocationPosition['coords'];
  readonly sygnaturaCzasowa: GeolocationPosition['timestamp'];
  naJSON: GeolocationPosition['toJSON'];
}
interface GeolocationPositionError {
  readonly kodKlawisza: GeolocationPositionError['code'];
  readonly komunikat: GeolocationPositionError['message'];
  readonly ODMOWA_UPRAWNIENIA: GeolocationPositionError['PERMISSION_DENIED'];
  readonly POZYCJA_NIEDOSTĘPNA: GeolocationPositionError['POSITION_UNAVAILABLE'];
  readonly PRZEKROCZONO_LIMIT_CZASU: GeolocationPositionError['TIMEOUT'];
}
interface GlobalEventHandlers {
  gdyPrzerwano: GlobalEventHandlers['onabort'];
  przyAnulowaniuAnimacji: GlobalEventHandlers['onanimationcancel'];
  przyKońcuAnimacji: GlobalEventHandlers['onanimationend'];
  przyPowtórzeniuAnimacji: GlobalEventHandlers['onanimationiteration'];
  przyRozpoczęciuAnimacji: GlobalEventHandlers['onanimationstart'];
  przyKliknięciuPomocniczym: GlobalEventHandlers['onauxclick'];
  przedWpisaniem: GlobalEventHandlers['onbeforeinput'];
  przedDopasowaniemTekstu: GlobalEventHandlers['onbeforematch'];
  przedPrzełączeniemStanu: GlobalEventHandlers['onbeforetoggle'];
  przyUtracieFokusu: GlobalEventHandlers['onblur'];
  przyAnulowaniu: GlobalEventHandlers['oncancel'];
  gdyMożnaOdtwarzać: GlobalEventHandlers['oncanplay'];
  gdyMożnaOdtworzyćDoKońca: GlobalEventHandlers['oncanplaythrough'];
  przyZmianie: GlobalEventHandlers['onchange'];
  przyKliknięciu: GlobalEventHandlers['onclick'];
  przyZamknięciu: GlobalEventHandlers['onclose'];
  przyUtracieKontekstu: GlobalEventHandlers['oncontextlost'];
  przyMenuKontekstowym: GlobalEventHandlers['oncontextmenu'];
  przyPrzywróceniuKontekstu: GlobalEventHandlers['oncontextrestored'];
  przyKopiowaniu: GlobalEventHandlers['oncopy'];
  przyZmianieNapisu: GlobalEventHandlers['oncuechange'];
  przyWycinaniu: GlobalEventHandlers['oncut'];
  przyPodwójnymKliknięciu: GlobalEventHandlers['ondblclick'];
  przyPrzeciąganiu: GlobalEventHandlers['ondrag'];
  przyKońcuPrzeciągania: GlobalEventHandlers['ondragend'];
  przyWejściuPrzeciągania: GlobalEventHandlers['ondragenter'];
  przyWyjściuPrzeciągania: GlobalEventHandlers['ondragleave'];
  przyPrzeciąganiuNad: GlobalEventHandlers['ondragover'];
  przyPoczątkuPrzeciągania: GlobalEventHandlers['ondragstart'];
  przyUpuszczeniu: GlobalEventHandlers['ondrop'];
  przyZmianieCzasuTrwania: GlobalEventHandlers['ondurationchange'];
  przyOpróżnieniuMediów: GlobalEventHandlers['onemptied'];
  przyZakończeniu: GlobalEventHandlers['onended'];
  przyBłędzie: GlobalEventHandlers['onerror'];
  przyFokusie: GlobalEventHandlers['onfocus'];
  przyDanychFormularza: GlobalEventHandlers['onformdata'];
  przyUzyskaniuPrzechwyceniaWskaźnika: GlobalEventHandlers['ongotpointercapture'];
  przyWpisywaniu: GlobalEventHandlers['oninput'];
  przyNiepoprawnejWartości: GlobalEventHandlers['oninvalid'];
  przyWciśnięciuKlawisza: GlobalEventHandlers['onkeydown'];
  przyNaciśnięciuKlawisza: GlobalEventHandlers['onkeypress'];
  przyZwolnieniuKlawisza: GlobalEventHandlers['onkeyup'];
  przyZaładowaniu: GlobalEventHandlers['onload'];
  przyZaładowaniuDanych: GlobalEventHandlers['onloadeddata'];
  przyZaładowaniuMetadanych: GlobalEventHandlers['onloadedmetadata'];
  przyPoczątkuŁadowania: GlobalEventHandlers['onloadstart'];
  przyUtraciePrzechwyceniaWskaźnika: GlobalEventHandlers['onlostpointercapture'];
  przyWciśnięciuMyszy: GlobalEventHandlers['onmousedown'];
  przyWejściuKursora: GlobalEventHandlers['onmouseenter'];
  przyWyjściuKursora: GlobalEventHandlers['onmouseleave'];
  przyRuchuMyszy: GlobalEventHandlers['onmousemove'];
  przyZjechaniu: GlobalEventHandlers['onmouseout'];
  przyNajechaniu: GlobalEventHandlers['onmouseover'];
  przyPuszczeniuMyszy: GlobalEventHandlers['onmouseup'];
  przyWklejaniu: GlobalEventHandlers['onpaste'];
  przyWstrzymaniu: GlobalEventHandlers['onpause'];
  przyOdtworzeniu: GlobalEventHandlers['onplay'];
  przyOdtwarzaniu: GlobalEventHandlers['onplaying'];
  przyAnulowaniuWskaźnika: GlobalEventHandlers['onpointercancel'];
  przyWciśnięciuWskaźnika: GlobalEventHandlers['onpointerdown'];
  przyWejściuWskaźnika: GlobalEventHandlers['onpointerenter'];
  przyWyjściuWskaźnika: GlobalEventHandlers['onpointerleave'];
  przyRuchuWskaźnika: GlobalEventHandlers['onpointermove'];
  przyZjechaniuWskaźnika: GlobalEventHandlers['onpointerout'];
  przyNajechaniuWskaźnika: GlobalEventHandlers['onpointerover'];
  przySurowejAktualizacjiWskaźnika: GlobalEventHandlers['onpointerrawupdate'];
  przyPuszczeniuWskaźnika: GlobalEventHandlers['onpointerup'];
  przyPostępie: GlobalEventHandlers['onprogress'];
  przyZmianiePrędkości: GlobalEventHandlers['onratechange'];
  przyZresetowaniu: GlobalEventHandlers['onreset'];
  przyZmianieRozmiaru: GlobalEventHandlers['onresize'];
  przyPrzewijaniu: GlobalEventHandlers['onscroll'];
  przyKońcuPrzewijania: GlobalEventHandlers['onscrollend'];
  przyNaruszeniuPolitykiBezpieczeństwa: GlobalEventHandlers['onsecuritypolicyviolation'];
  przyZakończeniuSzukania: GlobalEventHandlers['onseeked'];
  przySzukaniu: GlobalEventHandlers['onseeking'];
  przyZaznaczeniuTekstu: GlobalEventHandlers['onselect'];
  przyZmianieZaznaczenia: GlobalEventHandlers['onselectionchange'];
  przyPoczątkuZaznaczania: GlobalEventHandlers['onselectstart'];
  przyZmianieSzczeliny: GlobalEventHandlers['onslotchange'];
  przyUtknięciu: GlobalEventHandlers['onstalled'];
  przyWysłaniu: GlobalEventHandlers['onsubmit'];
  przyZawieszeniuPobierania: GlobalEventHandlers['onsuspend'];
  przyAktualizacjiCzasu: GlobalEventHandlers['ontimeupdate'];
  przyPrzełączeniu: GlobalEventHandlers['ontoggle'];
  przyAnulowaniuDotyku: GlobalEventHandlers['ontouchcancel'];
  przyKońcuDotyku: GlobalEventHandlers['ontouchend'];
  przyRuchuDotyku: GlobalEventHandlers['ontouchmove'];
  przyDotknięciu: GlobalEventHandlers['ontouchstart'];
  przyAnulowaniuPrzejścia: GlobalEventHandlers['ontransitioncancel'];
  przyKońcuPrzejścia: GlobalEventHandlers['ontransitionend'];
  przyUruchomieniuPrzejścia: GlobalEventHandlers['ontransitionrun'];
  przyRozpoczęciuPrzejścia: GlobalEventHandlers['ontransitionstart'];
  przyZmianieGłośności: GlobalEventHandlers['onvolumechange'];
  przyOczekiwaniu: GlobalEventHandlers['onwaiting'];
  przyKońcuAnimacjiWebkit: GlobalEventHandlers['onwebkitanimationend'];
  przyPowtórzeniuAnimacjiWebkit: GlobalEventHandlers['onwebkitanimationiteration'];
  przyRozpoczęciuAnimacjiWebkit: GlobalEventHandlers['onwebkitanimationstart'];
  przyKońcuPrzejściaWebkit: GlobalEventHandlers['onwebkittransitionend'];
  przyKółkuMyszy: GlobalEventHandlers['onwheel'];
}
interface HTMLAllCollection {
  readonly rozmiar: HTMLAllCollection['length'];
  elementNaPozycji: HTMLAllCollection['item'];
  nazwanyElement: HTMLAllCollection['namedItem'];
}
interface HTMLAnchorElement {
  kodowanieZnaków: HTMLAnchorElement['charset'];
  współrzędne: HTMLAnchorElement['coords'];
  pobieranie: HTMLAnchorElement['download'];
  językOdnośnika: HTMLAnchorElement['hreflang'];
  nazwa: HTMLAnchorElement['name'];
  adresyPing: HTMLAnchorElement['ping'];
  politykaOdsyłacza: HTMLAnchorElement['referrerPolicy'];
  relacja: HTMLAnchorElement['rel'];
  listaRelacji: HTMLAnchorElement['relList'];
  relacjaOdwrotna: HTMLAnchorElement['rev'];
  kształt: HTMLAnchorElement['shape'];
  cel: HTMLAnchorElement['target'];
  jakoTekst: HTMLAnchorElement['text'];
  rodzajZdarzenia: HTMLAnchorElement['type'];
}
interface HTMLAreaElement {
  opis: HTMLAreaElement['alt'];
  współrzędne: HTMLAreaElement['coords'];
  pobieranie: HTMLAreaElement['download'];
  bezAdresu: HTMLAreaElement['noHref'];
  adresyPing: HTMLAreaElement['ping'];
  politykaOdsyłacza: HTMLAreaElement['referrerPolicy'];
  relacja: HTMLAreaElement['rel'];
  listaRelacji: HTMLAreaElement['relList'];
  kształt: HTMLAreaElement['shape'];
  cel: HTMLAreaElement['target'];
}
interface HTMLBRElement {
  wyczyść: HTMLBRElement['clear'];
}
interface HTMLBaseElement {
  adres: HTMLBaseElement['href'];
  cel: HTMLBaseElement['target'];
}
interface HTMLBodyElement {
  kolorAktywnegoOdnośnika: HTMLBodyElement['aLink'];
  tło: HTMLBodyElement['background'];
  kolorTłaHTML: HTMLBodyElement['bgColor'];
  odnośnik: HTMLBodyElement['link'];
  jakoTekst: HTMLBodyElement['text'];
  kolorOdwiedzonegoOdnośnika: HTMLBodyElement['vLink'];
}
interface HTMLButtonElement {
  readonly formularz: HTMLButtonElement['form'];
  akcjaFormularza: HTMLButtonElement['formAction'];
  typKodowaniaPrzyciskuFormularza: HTMLButtonElement['formEnctype'];
  metodaFormularza: HTMLButtonElement['formMethod'];
  formularzBezWalidacji: HTMLButtonElement['formNoValidate'];
  celFormularza: HTMLButtonElement['formTarget'];
  readonly etykiety: HTMLButtonElement['labels'];
  nazwa: HTMLButtonElement['name'];
  rodzajZdarzenia: HTMLButtonElement['type'];
  readonly komunikatWalidacji: HTMLButtonElement['validationMessage'];
  readonly stanPoprawności: HTMLButtonElement['validity'];
  readonly czyPodlegaWalidacji: HTMLButtonElement['willValidate'];
  sprawdźPoprawność: HTMLButtonElement['checkValidity'];
  zgłośPoprawność: HTMLButtonElement['reportValidity'];
  ustawWłasnyKomunikatPoprawności: HTMLButtonElement['setCustomValidity'];
}
interface HTMLCanvasElement {
  wysokośćWłasna: HTMLCanvasElement['height'];
  szerokośćWłasna: HTMLCanvasElement['width'];
  przechwyćStrumień: HTMLCanvasElement['captureStream'];
  // @tłumaczy getContext
  pobierzKontekst(contextId: "2d", options?: (CanvasRenderingContext2DSettings | polskie.We_CanvasRenderingContext2DSettings)): CanvasRenderingContext2D | null;
  pobierzKontekst(contextId: "bitmaprenderer", options?: (ImageBitmapRenderingContextSettings | polskie.We_ImageBitmapRenderingContextSettings)): ImageBitmapRenderingContext | null;
  pobierzKontekst(contextId: "webgl", options?: (WebGLContextAttributes | polskie.We_WebGLContextAttributes)): WebGLRenderingContext | null;
  pobierzKontekst(contextId: "webgl2", options?: (WebGLContextAttributes | polskie.We_WebGLContextAttributes)): WebGL2RenderingContext | null;
  pobierzKontekst(contextId: string, options?: any): RenderingContext | null;
  naBlob: HTMLCanvasElement['toBlob'];
  naURLDanych: HTMLCanvasElement['toDataURL'];
  przekażSterowaniePozaEkran: HTMLCanvasElement['transferControlToOffscreen'];
}
interface HTMLCollectionBase {
  readonly rozmiar: HTMLCollectionBase['length'];
  elementNaPozycji: HTMLCollectionBase['item'];
}
interface HTMLCollection {
  nazwanyElement: HTMLCollection['namedItem'];
}
interface HTMLCollectionOf<T extends Element> {
  elementNaPozycji: HTMLCollectionOf<T>['item'];
  nazwanyElement: HTMLCollectionOf<T>['namedItem'];
}
interface HTMLDListElement {
  zwarty: HTMLDListElement['compact'];
}
interface HTMLDataElement {
  wartość: HTMLDataElement['value'];
}
interface HTMLDataListElement {
  readonly opcje: HTMLDataListElement['options'];
}
interface HTMLDetailsElement {
  nazwa: HTMLDetailsElement['name'];
  otwórz: HTMLDetailsElement['open'];
}
interface HTMLDialogElement {
  otwórz: HTMLDialogElement['open'];
  wartośćZwrotna: HTMLDialogElement['returnValue'];
  zamknij: HTMLDialogElement['close'];
  poprośOZamknięcie: HTMLDialogElement['requestClose'];
  pokaż: HTMLDialogElement['show'];
  pokażModalnie: HTMLDialogElement['showModal'];
}
interface HTMLDirectoryElement {
  zwarty: HTMLDirectoryElement['compact'];
}
interface HTMLDivElement {
  wyrównanie: HTMLDivElement['align'];
}
interface HTMLElement {
  klawiszDostępu: HTMLElement['accessKey'];
  readonly etykietaKlawiszaDostępu: HTMLElement['accessKeyLabel'];
  automatyczneWielkieLitery: HTMLElement['autocapitalize'];
  autokorekta: HTMLElement['autocorrect'];
  obejrzyj: HTMLElement['dir'];
  przeciągalny: HTMLElement['draggable'];
  bezwładny: HTMLElement['inert'];
  kodJęzyka: HTMLElement['lang'];
  readonly przesunięcieOdLewej: HTMLElement['offsetLeft'];
  readonly rodzicPozycjonujący: HTMLElement['offsetParent'];
  readonly przesunięcieOdGóry: HTMLElement['offsetTop'];
  tekstZewnętrzny: HTMLElement['outerText'];
  dymek: HTMLElement['popover'];
  sprawdzaniePisowni: HTMLElement['spellcheck'];
  przesuń: HTMLElement['translate'];
  sugestiePisania: HTMLElement['writingSuggestions'];
  dołączElementyWewnętrzne: HTMLElement['attachInternals'];
  ukryjDymek: HTMLElement['hidePopover'];
  pokażDymek: HTMLElement['showPopover'];
  przełączDymek: HTMLElement['togglePopover'];
}
interface HTMLEmbedElement {
  wyrównanie: HTMLEmbedElement['align'];
  wysokośćWłasna: HTMLEmbedElement['height'];
  nazwa: HTMLEmbedElement['name'];
  źródło: HTMLEmbedElement['src'];
  rodzajZdarzenia: HTMLEmbedElement['type'];
  szerokośćWłasna: HTMLEmbedElement['width'];
  pobierzDokumentSVG: HTMLEmbedElement['getSVGDocument'];
}
interface HTMLFieldSetElement {
  wyłączony: HTMLFieldSetElement['disabled'];
  readonly pola: HTMLFieldSetElement['elements'];
  readonly formularz: HTMLFieldSetElement['form'];
  nazwa: HTMLFieldSetElement['name'];
  readonly rodzajZdarzenia: HTMLFieldSetElement['type'];
  readonly komunikatWalidacji: HTMLFieldSetElement['validationMessage'];
  readonly stanPoprawności: HTMLFieldSetElement['validity'];
  readonly czyPodlegaWalidacji: HTMLFieldSetElement['willValidate'];
  sprawdźPoprawność: HTMLFieldSetElement['checkValidity'];
  zgłośPoprawność: HTMLFieldSetElement['reportValidity'];
  ustawWłasnyKomunikatPoprawności: HTMLFieldSetElement['setCustomValidity'];
}
interface HTMLFontElement {
  kolor: HTMLFontElement['color'];
  krójCzcionki: HTMLFontElement['face'];
  rozmiar: HTMLFontElement['size'];
}
interface HTMLFormControlsCollection {
  nazwanyElement: HTMLFormControlsCollection['namedItem'];
}
interface HTMLFormElement {
  akceptowaneZestawyZnaków: HTMLFormElement['acceptCharset'];
  akcja: HTMLFormElement['action'];
  autouzupełnianie: HTMLFormElement['autocomplete'];
  kodowanie: HTMLFormElement['encoding'];
  typKodowaniaFormularza: HTMLFormElement['enctype'];
  readonly rozmiar: HTMLFormElement['length'];
  metoda: HTMLFormElement['method'];
  nazwa: HTMLFormElement['name'];
  bezWalidacji: HTMLFormElement['noValidate'];
  relacja: HTMLFormElement['rel'];
  listaRelacji: HTMLFormElement['relList'];
  cel: HTMLFormElement['target'];
  zgłośPoprawność: HTMLFormElement['reportValidity'];
}
interface HTMLFrameElement {
  readonly dokumentZawartości: HTMLFrameElement['contentDocument'];
  readonly oknoZawartości: HTMLFrameElement['contentWindow'];
  obramowanieRamki: HTMLFrameElement['frameBorder'];
  adresDługiegoOpisu: HTMLFrameElement['longDesc'];
  wysokośćMarginesu: HTMLFrameElement['marginHeight'];
  szerokośćMarginesu: HTMLFrameElement['marginWidth'];
  nazwa: HTMLFrameElement['name'];
  bezZmianyRozmiaru: HTMLFrameElement['noResize'];
  przewijanie: HTMLFrameElement['scrolling'];
  źródło: HTMLFrameElement['src'];
}
interface HTMLFrameSetElement {
  liczbaKolumnPola: HTMLFrameSetElement['cols'];
  liczbaWierszy: HTMLFrameSetElement['rows'];
}
interface HTMLHRElement {
  wyrównanie: HTMLHRElement['align'];
  kolor: HTMLHRElement['color'];
  bezCieniowania: HTMLHRElement['noShade'];
  rozmiar: HTMLHRElement['size'];
  szerokośćWłasna: HTMLHRElement['width'];
}
interface HTMLHeadingElement {
  wyrównanie: HTMLHeadingElement['align'];
}
interface HTMLHtmlElement {
  wersja: HTMLHtmlElement['version'];
}
interface HTMLHyperlinkElementUtils {
  fragment: HTMLHyperlinkElementUtils['hash'];
  gospodarz: HTMLHyperlinkElementUtils['host'];
  nazwaGospodarza: HTMLHyperlinkElementUtils['hostname'];
  adres: HTMLHyperlinkElementUtils['href'];
  naCiąg: HTMLHyperlinkElementUtils['toString'];
  readonly pochodzenie: HTMLHyperlinkElementUtils['origin'];
  hasło: HTMLHyperlinkElementUtils['password'];
  ścieżka: HTMLHyperlinkElementUtils['pathname'];
  protokół: HTMLHyperlinkElementUtils['protocol'];
  zapytanie: HTMLHyperlinkElementUtils['search'];
  użytkownik: HTMLHyperlinkElementUtils['username'];
}
interface HTMLIFrameElement {
  wyrównanie: HTMLIFrameElement['align'];
  zezwolenia: HTMLIFrameElement['allow'];
  pozwalaNaPełnyEkran: HTMLIFrameElement['allowFullscreen'];
  readonly dokumentZawartości: HTMLIFrameElement['contentDocument'];
  readonly oknoZawartości: HTMLIFrameElement['contentWindow'];
  obramowanieRamki: HTMLIFrameElement['frameBorder'];
  wysokośćWłasna: HTMLIFrameElement['height'];
  sposóbŁadowania: HTMLIFrameElement['loading'];
  adresDługiegoOpisu: HTMLIFrameElement['longDesc'];
  wysokośćMarginesu: HTMLIFrameElement['marginHeight'];
  szerokośćMarginesu: HTMLIFrameElement['marginWidth'];
  nazwa: HTMLIFrameElement['name'];
  politykaOdsyłacza: HTMLIFrameElement['referrerPolicy'];
  piaskownica: HTMLIFrameElement['sandbox'];
  przewijanie: HTMLIFrameElement['scrolling'];
  źródło: HTMLIFrameElement['src'];
  dokumentŹródłowy: HTMLIFrameElement['srcdoc'];
  szerokośćWłasna: HTMLIFrameElement['width'];
  pobierzDokumentSVG: HTMLIFrameElement['getSVGDocument'];
}
interface HTMLImageElement {
  wyrównanie: HTMLImageElement['align'];
  obramowanie: HTMLImageElement['border'];
  readonly kompletny: HTMLImageElement['complete'];
  międzyźródłowość: HTMLImageElement['crossOrigin'];
  readonly bieżąceŹródło: HTMLImageElement['currentSrc'];
  sposóbDekodowania: HTMLImageElement['decoding'];
  priorytetPobierania: HTMLImageElement['fetchPriority'];
  wysokośćWłasna: HTMLImageElement['height'];
  odstępPoziomy: HTMLImageElement['hspace'];
  czyMapaSerwera: HTMLImageElement['isMap'];
  sposóbŁadowania: HTMLImageElement['loading'];
  adresDługiegoOpisu: HTMLImageElement['longDesc'];
  źródłoNiskiejJakości: HTMLImageElement['lowsrc'];
  nazwa: HTMLImageElement['name'];
  readonly naturalnaWysokość: HTMLImageElement['naturalHeight'];
  readonly naturalnaSzerokość: HTMLImageElement['naturalWidth'];
  politykaOdsyłacza: HTMLImageElement['referrerPolicy'];
  rozmiary: HTMLImageElement['sizes'];
  zestawŹródeł: HTMLImageElement['srcset'];
  mapaObrazu: HTMLImageElement['useMap'];
  odstępPionowy: HTMLImageElement['vspace'];
  szerokośćWłasna: HTMLImageElement['width'];
  zdekoduj: HTMLImageElement['decode'];
}
interface HTMLInputElement {
  akceptowaneTypy: HTMLInputElement['accept'];
  wyrównanie: HTMLInputElement['align'];
  opis: HTMLInputElement['alt'];
  autouzupełnianie: HTMLInputElement['autocomplete'];
  przechwytywanie: HTMLInputElement['capture'];
  domyślnieZaznaczony: HTMLInputElement['defaultChecked'];
  wartośćDomyślna: HTMLInputElement['defaultValue'];
  nazwaPolaKierunku: HTMLInputElement['dirName'];
  readonly formularz: HTMLInputElement['form'];
  akcjaFormularza: HTMLInputElement['formAction'];
  typKodowaniaPrzyciskuFormularza: HTMLInputElement['formEnctype'];
  metodaFormularza: HTMLInputElement['formMethod'];
  formularzBezWalidacji: HTMLInputElement['formNoValidate'];
  celFormularza: HTMLInputElement['formTarget'];
  wysokośćWłasna: HTMLInputElement['height'];
  nieokreślony: HTMLInputElement['indeterminate'];
  readonly etykiety: HTMLInputElement['labels'];
  readonly lista: HTMLInputElement['list'];
  maksimum: HTMLInputElement['max'];
  maksDługość: HTMLInputElement['maxLength'];
  minimum: HTMLInputElement['min'];
  minDługość: HTMLInputElement['minLength'];
  wielokrotny: HTMLInputElement['multiple'];
  nazwa: HTMLInputElement['name'];
  wzorzec: HTMLInputElement['pattern'];
  kierunekZaznaczenia: HTMLInputElement['selectionDirection'];
  koniecZaznaczenia: HTMLInputElement['selectionEnd'];
  początekZaznaczenia: HTMLInputElement['selectionStart'];
  rozmiar: HTMLInputElement['size'];
  źródło: HTMLInputElement['src'];
  krok: HTMLInputElement['step'];
  rodzajZdarzenia: HTMLInputElement['type'];
  mapaObrazu: HTMLInputElement['useMap'];
  readonly komunikatWalidacji: HTMLInputElement['validationMessage'];
  readonly stanPoprawności: HTMLInputElement['validity'];
  wartośćJakoData: HTMLInputElement['valueAsDate'];
  wartośćJakoLiczba: HTMLInputElement['valueAsNumber'];
  readonly webkitWpisy: HTMLInputElement['webkitEntries'];
  webkitKatalog: HTMLInputElement['webkitdirectory'];
  szerokośćWłasna: HTMLInputElement['width'];
  readonly czyPodlegaWalidacji: HTMLInputElement['willValidate'];
  sprawdźPoprawność: HTMLInputElement['checkValidity'];
  zgłośPoprawność: HTMLInputElement['reportValidity'];
  ustawWłasnyKomunikatPoprawności: HTMLInputElement['setCustomValidity'];
  ustawTekstZakresu: HTMLInputElement['setRangeText'];
  ustawZakresZaznaczenia: HTMLInputElement['setSelectionRange'];
  pokażSelektor: HTMLInputElement['showPicker'];
  krokWDół: HTMLInputElement['stepDown'];
  krokWGórę: HTMLInputElement['stepUp'];
}
interface HTMLLIElement {
  rodzajZdarzenia: HTMLLIElement['type'];
  wartość: HTMLLIElement['value'];
}
interface HTMLLabelElement {
  readonly kontrolka: HTMLLabelElement['control'];
  readonly formularz: HTMLLabelElement['form'];
  dlaElementu: HTMLLabelElement['htmlFor'];
}
interface HTMLLegendElement {
  wyrównanie: HTMLLegendElement['align'];
  readonly formularz: HTMLLegendElement['form'];
}
interface HTMLLinkElement {
  jako: HTMLLinkElement['as'];
  blokujący: HTMLLinkElement['blocking'];
  kodowanieZnaków: HTMLLinkElement['charset'];
  międzyźródłowość: HTMLLinkElement['crossOrigin'];
  wyłączony: HTMLLinkElement['disabled'];
  priorytetPobierania: HTMLLinkElement['fetchPriority'];
  adres: HTMLLinkElement['href'];
  językOdnośnika: HTMLLinkElement['hreflang'];
  rozmiaryObrazu: HTMLLinkElement['imageSizes'];
  zestawŹródełObrazu: HTMLLinkElement['imageSrcset'];
  integralność: HTMLLinkElement['integrity'];
  politykaOdsyłacza: HTMLLinkElement['referrerPolicy'];
  relacja: HTMLLinkElement['rel'];
  listaRelacji: HTMLLinkElement['relList'];
  relacjaOdwrotna: HTMLLinkElement['rev'];
  rozmiary: HTMLLinkElement['sizes'];
  cel: HTMLLinkElement['target'];
  rodzajZdarzenia: HTMLLinkElement['type'];
}
interface HTMLMapElement {
  readonly obszary: HTMLMapElement['areas'];
  nazwa: HTMLMapElement['name'];
}
interface HTMLMarqueeElement {
  zachowanie: HTMLMarqueeElement['behavior'];
  kolorTłaHTML: HTMLMarqueeElement['bgColor'];
  kierunek: HTMLMarqueeElement['direction'];
  wysokośćWłasna: HTMLMarqueeElement['height'];
  odstępPoziomy: HTMLMarqueeElement['hspace'];
  zapętlenie: HTMLMarqueeElement['loop'];
  krokPrzewijania: HTMLMarqueeElement['scrollAmount'];
  opóźnieniePrzewijania: HTMLMarqueeElement['scrollDelay'];
  rzeczywistaPrędkość: HTMLMarqueeElement['trueSpeed'];
  odstępPionowy: HTMLMarqueeElement['vspace'];
  szerokośćWłasna: HTMLMarqueeElement['width'];
  rozpocznij: HTMLMarqueeElement['start'];
  zatrzymaj: HTMLMarqueeElement['stop'];
}
interface HTMLMediaElement {
  autoodtwarzanie: HTMLMediaElement['autoplay'];
  readonly zbuforowane: HTMLMediaElement['buffered'];
  elementySterujące: HTMLMediaElement['controls'];
  międzyźródłowość: HTMLMediaElement['crossOrigin'];
  readonly bieżąceŹródło: HTMLMediaElement['currentSrc'];
  bieżącyCzas: HTMLMediaElement['currentTime'];
  domyślnieWyciszony: HTMLMediaElement['defaultMuted'];
  domyślnaPrędkośćOdtwarzania: HTMLMediaElement['defaultPlaybackRate'];
  wyłączOdtwarzanieZdalne: HTMLMediaElement['disableRemotePlayback'];
  readonly czasTrwania: HTMLMediaElement['duration'];
  readonly zakończone: HTMLMediaElement['ended'];
  readonly błąd: HTMLMediaElement['error'];
  zapętlenie: HTMLMediaElement['loop'];
  readonly kluczeMediów: HTMLMediaElement['mediaKeys'];
  wyciszony: HTMLMediaElement['muted'];
  readonly stanSieci: HTMLMediaElement['networkState'];
  przyZaszyfrowanychDanych: HTMLMediaElement['onencrypted'];
  przyOczekiwaniuNaKlucz: HTMLMediaElement['onwaitingforkey'];
  readonly wstrzymany: HTMLMediaElement['paused'];
  prędkośćOdtwarzania: HTMLMediaElement['playbackRate'];
  readonly odtworzoneZakresy: HTMLMediaElement['played'];
  wstępneŁadowanie: HTMLMediaElement['preload'];
  zachowujeWysokośćTonu: HTMLMediaElement['preservesPitch'];
  readonly stanGotowości: HTMLMediaElement['readyState'];
  readonly zdalny: HTMLMediaElement['remote'];
  readonly przewijalneZakresy: HTMLMediaElement['seekable'];
  readonly szukanie: HTMLMediaElement['seeking'];
  readonly idUrządzeniaWyjściowego: HTMLMediaElement['sinkId'];
  źródło: HTMLMediaElement['src'];
  obiektŹródłowy: HTMLMediaElement['srcObject'];
  readonly ścieżkiTekstowe: HTMLMediaElement['textTracks'];
  głośność: HTMLMediaElement['volume'];
  dodajŚcieżkęTekstową: HTMLMediaElement['addTextTrack'];
  czyMożeOdtworzyćTyp: HTMLMediaElement['canPlayType'];
  szybkoPrzewiń: HTMLMediaElement['fastSeek'];
  załaduj: HTMLMediaElement['load'];
  wstrzymaj: HTMLMediaElement['pause'];
  odtwórz: HTMLMediaElement['play'];
  ustawKluczeMediów: HTMLMediaElement['setMediaKeys'];
  ustawUrządzenieWyjściowe: HTMLMediaElement['setSinkId'];
  readonly SIEĆ_PUSTA: HTMLMediaElement['NETWORK_EMPTY'];
  readonly SIEĆ_BEZCZYNNA: HTMLMediaElement['NETWORK_IDLE'];
  readonly SIEĆ_ŁADUJE: HTMLMediaElement['NETWORK_LOADING'];
  readonly SIEĆ_BRAK_ŹRÓDŁA: HTMLMediaElement['NETWORK_NO_SOURCE'];
  readonly NIE_MA_NIC: HTMLMediaElement['HAVE_NOTHING'];
  readonly MA_METADANE: HTMLMediaElement['HAVE_METADATA'];
  readonly MA_BIEŻĄCE_DANE: HTMLMediaElement['HAVE_CURRENT_DATA'];
  readonly MA_PRZYSZŁE_DANE: HTMLMediaElement['HAVE_FUTURE_DATA'];
  readonly MA_WYSTARCZAJĄCO_DANYCH: HTMLMediaElement['HAVE_ENOUGH_DATA'];
}
interface HTMLMenuElement {
  zwarty: HTMLMenuElement['compact'];
}
interface HTMLMetaElement {
  zawartość: HTMLMetaElement['content'];
  odpowiednikNagłówkaHTTP: HTMLMetaElement['httpEquiv'];
  nazwa: HTMLMetaElement['name'];
  schemat: HTMLMetaElement['scheme'];
}
interface HTMLMeterElement {
  wysoki: HTMLMeterElement['high'];
  readonly etykiety: HTMLMeterElement['labels'];
  niski: HTMLMeterElement['low'];
  maksimum: HTMLMeterElement['max'];
  minimum: HTMLMeterElement['min'];
  wartość: HTMLMeterElement['value'];
}
interface HTMLModElement {
  źródłoCytatu: HTMLModElement['cite'];
  dataICzas: HTMLModElement['dateTime'];
}
interface HTMLOListElement {
  zwarty: HTMLOListElement['compact'];
  czyOdwróconaNumeracja: HTMLOListElement['reversed'];
  rozpocznij: HTMLOListElement['start'];
  rodzajZdarzenia: HTMLOListElement['type'];
}
interface HTMLObjectElement {
  wyrównanie: HTMLObjectElement['align'];
  archiwum: HTMLObjectElement['archive'];
  obramowanie: HTMLObjectElement['border'];
  kodKlawisza: HTMLObjectElement['code'];
  bazaKodu: HTMLObjectElement['codeBase'];
  typKodu: HTMLObjectElement['codeType'];
  readonly dokumentZawartości: HTMLObjectElement['contentDocument'];
  readonly oknoZawartości: HTMLObjectElement['contentWindow'];
  zawartośćDanych: HTMLObjectElement['data'];
  tylkoZadeklarowany: HTMLObjectElement['declare'];
  readonly formularz: HTMLObjectElement['form'];
  wysokośćWłasna: HTMLObjectElement['height'];
  odstępPoziomy: HTMLObjectElement['hspace'];
  nazwa: HTMLObjectElement['name'];
  komunikatOczekiwania: HTMLObjectElement['standby'];
  rodzajZdarzenia: HTMLObjectElement['type'];
  mapaObrazu: HTMLObjectElement['useMap'];
  readonly komunikatWalidacji: HTMLObjectElement['validationMessage'];
  readonly stanPoprawności: HTMLObjectElement['validity'];
  odstępPionowy: HTMLObjectElement['vspace'];
  szerokośćWłasna: HTMLObjectElement['width'];
  readonly czyPodlegaWalidacji: HTMLObjectElement['willValidate'];
  sprawdźPoprawność: HTMLObjectElement['checkValidity'];
  pobierzDokumentSVG: HTMLObjectElement['getSVGDocument'];
  zgłośPoprawność: HTMLObjectElement['reportValidity'];
  ustawWłasnyKomunikatPoprawności: HTMLObjectElement['setCustomValidity'];
}
interface HTMLOptGroupElement {
  wyłączony: HTMLOptGroupElement['disabled'];
  etykieta: HTMLOptGroupElement['label'];
}
interface HTMLOptionElement {
  domyślnieWybrany: HTMLOptionElement['defaultSelected'];
  wyłączony: HTMLOptionElement['disabled'];
  readonly formularz: HTMLOptionElement['form'];
  readonly numerIndeksu: HTMLOptionElement['index'];
  etykieta: HTMLOptionElement['label'];
  wybrany: HTMLOptionElement['selected'];
  jakoTekst: HTMLOptionElement['text'];
  wartość: HTMLOptionElement['value'];
}
interface HTMLOptionsCollection {
  rozmiar: HTMLOptionsCollection['length'];
  wybranyIndeks: HTMLOptionsCollection['selectedIndex'];
  dodaj: HTMLOptionsCollection['add'];
  usuń: HTMLOptionsCollection['remove'];
}
interface HTMLOrSVGElement {
  automatycznyFokus: HTMLOrSVGElement['autofocus'];
  readonly dane: HTMLOrSVGElement['dataset'];
  kolejnośćTabulacji: HTMLOrSVGElement['tabIndex'];
  usuńFokus: HTMLOrSVGElement['blur'];
  // @tłumaczy focus
  ustawFokus(options?: (FocusOptions | polskie.We_FocusOptions)): void;
}
interface HTMLOutputElement {
  wartośćDomyślna: HTMLOutputElement['defaultValue'];
  readonly formularz: HTMLOutputElement['form'];
  dlaElementu: HTMLOutputElement['htmlFor'];
  readonly etykiety: HTMLOutputElement['labels'];
  nazwa: HTMLOutputElement['name'];
  readonly rodzajZdarzenia: HTMLOutputElement['type'];
  readonly komunikatWalidacji: HTMLOutputElement['validationMessage'];
  readonly stanPoprawności: HTMLOutputElement['validity'];
  wartość: HTMLOutputElement['value'];
  readonly czyPodlegaWalidacji: HTMLOutputElement['willValidate'];
  sprawdźPoprawność: HTMLOutputElement['checkValidity'];
  zgłośPoprawność: HTMLOutputElement['reportValidity'];
  ustawWłasnyKomunikatPoprawności: HTMLOutputElement['setCustomValidity'];
}
interface HTMLParagraphElement {
  wyrównanie: HTMLParagraphElement['align'];
}
interface HTMLParamElement {
  nazwa: HTMLParamElement['name'];
  rodzajZdarzenia: HTMLParamElement['type'];
  wartość: HTMLParamElement['value'];
  typWartości: HTMLParamElement['valueType'];
}
interface HTMLPreElement {
  szerokośćWłasna: HTMLPreElement['width'];
}
interface HTMLProgressElement {
  readonly etykiety: HTMLProgressElement['labels'];
  maksimum: HTMLProgressElement['max'];
  readonly pozycja: HTMLProgressElement['position'];
  wartość: HTMLProgressElement['value'];
}
interface HTMLQuoteElement {
  źródłoCytatu: HTMLQuoteElement['cite'];
}
interface HTMLScriptElement {
  asynchroniczny: HTMLScriptElement['async'];
  blokujący: HTMLScriptElement['blocking'];
  kodowanieZnaków: HTMLScriptElement['charset'];
  międzyźródłowość: HTMLScriptElement['crossOrigin'];
  odrocz: HTMLScriptElement['defer'];
  zdarzenie: HTMLScriptElement['event'];
  priorytetPobierania: HTMLScriptElement['fetchPriority'];
  dlaElementu: HTMLScriptElement['htmlFor'];
  integralność: HTMLScriptElement['integrity'];
  bezModułów: HTMLScriptElement['noModule'];
  politykaOdsyłacza: HTMLScriptElement['referrerPolicy'];
  źródło: HTMLScriptElement['src'];
  jakoTekst: HTMLScriptElement['text'];
  rodzajZdarzenia: HTMLScriptElement['type'];
}
interface HTMLSelectElement {
  autouzupełnianie: HTMLSelectElement['autocomplete'];
  readonly formularz: HTMLSelectElement['form'];
  readonly etykiety: HTMLSelectElement['labels'];
  rozmiar: HTMLSelectElement['length'];
  wielokrotny: HTMLSelectElement['multiple'];
  nazwa: HTMLSelectElement['name'];
  readonly wybraneOpcje: HTMLSelectElement['selectedOptions'];
  readonly rodzajZdarzenia: HTMLSelectElement['type'];
  readonly komunikatWalidacji: HTMLSelectElement['validationMessage'];
  readonly stanPoprawności: HTMLSelectElement['validity'];
  readonly czyPodlegaWalidacji: HTMLSelectElement['willValidate'];
  dodaj: HTMLSelectElement['add'];
  sprawdźPoprawność: HTMLSelectElement['checkValidity'];
  elementNaPozycji: HTMLSelectElement['item'];
  nazwanyElement: HTMLSelectElement['namedItem'];
  usuń: HTMLSelectElement['remove'];
  zgłośPoprawność: HTMLSelectElement['reportValidity'];
  ustawWłasnyKomunikatPoprawności: HTMLSelectElement['setCustomValidity'];
  pokażSelektor: HTMLSelectElement['showPicker'];
}
interface HTMLSlotElement {
  nazwa: HTMLSlotElement['name'];
  przypisz: HTMLSlotElement['assign'];
  // @tłumaczy assignedElements
  przypisaneElementy(options?: (AssignedNodesOptions | polskie.We_AssignedNodesOptions)): Element[];
  // @tłumaczy assignedNodes
  przypisaneWęzły(options?: (AssignedNodesOptions | polskie.We_AssignedNodesOptions)): Node[];
}
interface HTMLSourceElement {
  wysokośćWłasna: HTMLSourceElement['height'];
  rozmiary: HTMLSourceElement['sizes'];
  źródło: HTMLSourceElement['src'];
  zestawŹródeł: HTMLSourceElement['srcset'];
  rodzajZdarzenia: HTMLSourceElement['type'];
  szerokośćWłasna: HTMLSourceElement['width'];
}
interface HTMLStyleElement {
  blokujący: HTMLStyleElement['blocking'];
  wyłączony: HTMLStyleElement['disabled'];
  rodzajZdarzenia: HTMLStyleElement['type'];
}
interface HTMLTableCaptionElement {
  wyrównanie: HTMLTableCaptionElement['align'];
}
interface HTMLTableCellElement {
  skrót: HTMLTableCellElement['abbr'];
  wyrównanie: HTMLTableCellElement['align'];
  oś: HTMLTableCellElement['axis'];
  kolorTłaHTML: HTMLTableCellElement['bgColor'];
  readonly indeksKomórki: HTMLTableCellElement['cellIndex'];
  rozpiętośćKolumn: HTMLTableCellElement['colSpan'];
  nagłówki: HTMLTableCellElement['headers'];
  wysokośćWłasna: HTMLTableCellElement['height'];
  bezZawijania: HTMLTableCellElement['noWrap'];
  rozpiętośćWierszy: HTMLTableCellElement['rowSpan'];
  zakresDziałania: HTMLTableCellElement['scope'];
  wyrównaniePionoweHTML: HTMLTableCellElement['vAlign'];
  szerokośćWłasna: HTMLTableCellElement['width'];
}
interface HTMLTableColElement {
  wyrównanie: HTMLTableColElement['align'];
  przęsło: HTMLTableColElement['span'];
  wyrównaniePionoweHTML: HTMLTableColElement['vAlign'];
  szerokośćWłasna: HTMLTableColElement['width'];
}
interface HTMLTableElement {
  wyrównanie: HTMLTableElement['align'];
  kolorTłaHTML: HTMLTableElement['bgColor'];
  obramowanie: HTMLTableElement['border'];
  podpisTabeli: HTMLTableElement['caption'];
  dopełnienieKomórek: HTMLTableElement['cellPadding'];
  odstępyKomórek: HTMLTableElement['cellSpacing'];
  ramka: HTMLTableElement['frame'];
  readonly liczbaWierszy: HTMLTableElement['rows'];
  linie: HTMLTableElement['rules'];
  podsumowanie: HTMLTableElement['summary'];
  readonly treściTabeli: HTMLTableElement['tBodies'];
  stopkaTabeli: HTMLTableElement['tFoot'];
  nagłówekTabeli: HTMLTableElement['tHead'];
  szerokośćWłasna: HTMLTableElement['width'];
  utwórzPodpisTabeli: HTMLTableElement['createCaption'];
  utwórzTreśćTabeli: HTMLTableElement['createTBody'];
  utwórzStopkęTabeli: HTMLTableElement['createTFoot'];
  utwórzNagłówekTabeli: HTMLTableElement['createTHead'];
  skasujPodpisTabeli: HTMLTableElement['deleteCaption'];
  skasujWiersz: HTMLTableElement['deleteRow'];
  skasujStopkęTabeli: HTMLTableElement['deleteTFoot'];
  skasujNagłówekTabeli: HTMLTableElement['deleteTHead'];
  wstawWiersz: HTMLTableElement['insertRow'];
}
interface HTMLTableRowElement {
  wyrównanie: HTMLTableRowElement['align'];
  kolorTłaHTML: HTMLTableRowElement['bgColor'];
  readonly komórki: HTMLTableRowElement['cells'];
  readonly indeksWiersza: HTMLTableRowElement['rowIndex'];
  readonly indeksWierszaWSekcji: HTMLTableRowElement['sectionRowIndex'];
  wyrównaniePionoweHTML: HTMLTableRowElement['vAlign'];
  skasujKomórkę: HTMLTableRowElement['deleteCell'];
  wstawKomórkę: HTMLTableRowElement['insertCell'];
}
interface HTMLTableSectionElement {
  wyrównanie: HTMLTableSectionElement['align'];
  readonly liczbaWierszy: HTMLTableSectionElement['rows'];
  wyrównaniePionoweHTML: HTMLTableSectionElement['vAlign'];
  skasujWiersz: HTMLTableSectionElement['deleteRow'];
  wstawWiersz: HTMLTableSectionElement['insertRow'];
}
interface HTMLTemplateElement {
  readonly zawartość: HTMLTemplateElement['content'];
  korzeńCieniaKlonowalny: HTMLTemplateElement['shadowRootClonable'];
  korzeńCieniaDelegujeFokus: HTMLTemplateElement['shadowRootDelegatesFocus'];
  trybKorzeniaCienia: HTMLTemplateElement['shadowRootMode'];
  korzeńCieniaSerializowalny: HTMLTemplateElement['shadowRootSerializable'];
}
interface HTMLTextAreaElement {
  autouzupełnianie: HTMLTextAreaElement['autocomplete'];
  liczbaKolumnPola: HTMLTextAreaElement['cols'];
  wartośćDomyślna: HTMLTextAreaElement['defaultValue'];
  nazwaPolaKierunku: HTMLTextAreaElement['dirName'];
  readonly formularz: HTMLTextAreaElement['form'];
  readonly etykiety: HTMLTextAreaElement['labels'];
  maksDługość: HTMLTextAreaElement['maxLength'];
  minDługość: HTMLTextAreaElement['minLength'];
  nazwa: HTMLTextAreaElement['name'];
  liczbaWierszy: HTMLTextAreaElement['rows'];
  kierunekZaznaczenia: HTMLTextAreaElement['selectionDirection'];
  koniecZaznaczenia: HTMLTextAreaElement['selectionEnd'];
  początekZaznaczenia: HTMLTextAreaElement['selectionStart'];
  readonly długośćTekstu: HTMLTextAreaElement['textLength'];
  readonly rodzajZdarzenia: HTMLTextAreaElement['type'];
  readonly komunikatWalidacji: HTMLTextAreaElement['validationMessage'];
  readonly stanPoprawności: HTMLTextAreaElement['validity'];
  readonly czyPodlegaWalidacji: HTMLTextAreaElement['willValidate'];
  opakujStrumień: HTMLTextAreaElement['wrap'];
  sprawdźPoprawność: HTMLTextAreaElement['checkValidity'];
  zgłośPoprawność: HTMLTextAreaElement['reportValidity'];
  ustawWłasnyKomunikatPoprawności: HTMLTextAreaElement['setCustomValidity'];
  ustawTekstZakresu: HTMLTextAreaElement['setRangeText'];
  ustawZakresZaznaczenia: HTMLTextAreaElement['setSelectionRange'];
}
interface HTMLTimeElement {
  dataICzas: HTMLTimeElement['dateTime'];
}
interface HTMLTitleElement {
  jakoTekst: HTMLTitleElement['text'];
}
interface HTMLTrackElement {
  domyślny: HTMLTrackElement['default'];
  rodzaj: HTMLTrackElement['kind'];
  etykieta: HTMLTrackElement['label'];
  readonly stanGotowości: HTMLTrackElement['readyState'];
  źródło: HTMLTrackElement['src'];
  językŹródła: HTMLTrackElement['srclang'];
  readonly ścieżkaMediów: HTMLTrackElement['track'];
  readonly BRAK: HTMLTrackElement['NONE'];
  readonly ŁADOWANIE: HTMLTrackElement['LOADING'];
  readonly ZAŁADOWANE: HTMLTrackElement['LOADED'];
  readonly BŁĄD: HTMLTrackElement['ERROR'];
}
interface HTMLUListElement {
  zwarty: HTMLUListElement['compact'];
  rodzajZdarzenia: HTMLUListElement['type'];
}
interface HTMLVideoElement {
  wyłączObrazWObrazie: HTMLVideoElement['disablePictureInPicture'];
  wysokośćWłasna: HTMLVideoElement['height'];
  przyWłączeniuObrazuWObrazie: HTMLVideoElement['onenterpictureinpicture'];
  przyWyłączeniuObrazuWObrazie: HTMLVideoElement['onleavepictureinpicture'];
  odtwarzanieWTreści: HTMLVideoElement['playsInline'];
  plakat: HTMLVideoElement['poster'];
  readonly wysokośćWideo: HTMLVideoElement['videoHeight'];
  readonly szerokośćWideo: HTMLVideoElement['videoWidth'];
  szerokośćWłasna: HTMLVideoElement['width'];
  anulujZwrotnąKlatkiWideo: HTMLVideoElement['cancelVideoFrameCallback'];
  pobierzJakośćOdtwarzaniaWideo: HTMLVideoElement['getVideoPlaybackQuality'];
  włączObrazWObrazie: HTMLVideoElement['requestPictureInPicture'];
  // @tłumaczy requestVideoFrameCallback
  zażądajZwrotnejKlatkiWideo(callback: VideoFrameRequestCallback): number;
}
interface HashChangeEvent {
  readonly nowyURL: HashChangeEvent['newURL'];
  readonly staryURL: HashChangeEvent['oldURL'];
}
interface Headers {
  dołącz: Headers['append'];
  skasuj: Headers['delete'];
  pobierz: Headers['get'];
  pobierzUstawianeCiasteczka: Headers['getSetCookie'];
  ma: Headers['has'];
  ustaw: Headers['set'];
  dlaKażdego: Headers['forEach'];
  pary: Headers['entries'];
  klucze: Headers['keys'];
  wartości: Headers['values'];
}
interface Highlight {
  priorytet: Highlight['priority'];
  rodzajZdarzenia: Highlight['type'];
  dlaKażdego: Highlight['forEach'];
}
interface HighlightRegistry {
  dlaKażdego: HighlightRegistry['forEach'];
}
interface History {
  readonly rozmiar: History['length'];
  przywracaniePrzewinięcia: History['scrollRestoration'];
  readonly stan: History['state'];
  wstecz: History['back'];
  naprzód: History['forward'];
  idźDo: History['go'];
  dodajStanHistorii: History['pushState'];
  zastąpStanHistorii: History['replaceState'];
}
interface IDBCursor {
  readonly kierunek: IDBCursor['direction'];
  readonly klucz: IDBCursor['key'];
  readonly kluczGłówny: IDBCursor['primaryKey'];
  readonly żądanie: IDBCursor['request'];
  readonly źródło: IDBCursor['source'];
  posuńNaprzód: IDBCursor['advance'];
  kontynuuj: IDBCursor['continue'];
  kontynuujOdKluczaGłównego: IDBCursor['continuePrimaryKey'];
  skasuj: IDBCursor['delete'];
  zaktualizuj: IDBCursor['update'];
}
interface IDBCursorWithValue {
  readonly wartość: IDBCursorWithValue['value'];
}
interface IDBDatabase {
  readonly nazwa: IDBDatabase['name'];
  readonly nazwyMagazynówObiektów: IDBDatabase['objectStoreNames'];
  gdyPrzerwano: IDBDatabase['onabort'];
  przyZamknięciu: IDBDatabase['onclose'];
  przyBłędzie: IDBDatabase['onerror'];
  przyZmianieWersji: IDBDatabase['onversionchange'];
  readonly wersja: IDBDatabase['version'];
  zamknij: IDBDatabase['close'];
  // @tłumaczy createObjectStore
  utwórzMagazynObiektów(name: string, options?: (IDBObjectStoreParameters | polskie.We_IDBObjectStoreParameters)): IDBObjectStore;
  skasujMagazynObiektów: IDBDatabase['deleteObjectStore'];
  // @tłumaczy transaction
  transakcja(storeNames: string | string[], mode?: IDBTransactionMode, options?: (IDBTransactionOptions | polskie.We_IDBTransactionOptions)): IDBTransaction;
  transakcja(storeNames: string | Iterable<string>, mode?: IDBTransactionMode, options?: (IDBTransactionOptions | polskie.We_IDBTransactionOptions)): IDBTransaction;
}
interface IDBFactory {
  porównajKlucze: IDBFactory['cmp'];
  // @tłumaczy databases
  bazyDanych(): Promise<(IDBDatabaseInfo & polskie.Wy_IDBDatabaseInfo)[]>;
  skasujBazęDanych: IDBFactory['deleteDatabase'];
  otwórz: IDBFactory['open'];
}
interface IDBIndex {
  readonly ścieżkaKlucza: IDBIndex['keyPath'];
  readonly wieloWpisowy: IDBIndex['multiEntry'];
  nazwa: IDBIndex['name'];
  readonly magazynObiektów: IDBIndex['objectStore'];
  readonly unikalny: IDBIndex['unique'];
  licz: IDBIndex['count'];
  pobierz: IDBIndex['get'];
  pobierzWszystkie: IDBIndex['getAll'];
  pobierzWszystkieKlucze: IDBIndex['getAllKeys'];
  pobierzKlucz: IDBIndex['getKey'];
  otwórzKursor: IDBIndex['openCursor'];
  otwórzKursorKluczy: IDBIndex['openKeyCursor'];
}
interface IDBKeyRange {
  readonly dolnaGranica: IDBKeyRange['lower'];
  readonly dolnaGranicaOtwarta: IDBKeyRange['lowerOpen'];
  readonly górnaGranica: IDBKeyRange['upper'];
  readonly górnaGranicaOtwarta: IDBKeyRange['upperOpen'];
  zawiera: IDBKeyRange['includes'];
}
interface IDBObjectStore {
  readonly autoinkrementacja: IDBObjectStore['autoIncrement'];
  readonly nazwyIndeksów: IDBObjectStore['indexNames'];
  readonly ścieżkaKlucza: IDBObjectStore['keyPath'];
  nazwa: IDBObjectStore['name'];
  readonly transakcja: IDBObjectStore['transaction'];
  dodaj: IDBObjectStore['add'];
  wyczyść: IDBObjectStore['clear'];
  licz: IDBObjectStore['count'];
  // @tłumaczy createIndex
  utwórzIndeks(name: string, keyPath: string | string[], options?: (IDBIndexParameters | polskie.We_IDBIndexParameters)): IDBIndex;
  utwórzIndeks(name: string, keyPath: string | Iterable<string>, options?: (IDBIndexParameters | polskie.We_IDBIndexParameters)): IDBIndex;
  skasuj: IDBObjectStore['delete'];
  skasujIndeks: IDBObjectStore['deleteIndex'];
  pobierz: IDBObjectStore['get'];
  pobierzWszystkie: IDBObjectStore['getAll'];
  pobierzWszystkieKlucze: IDBObjectStore['getAllKeys'];
  pobierzKlucz: IDBObjectStore['getKey'];
  numerIndeksu: IDBObjectStore['index'];
  otwórzKursor: IDBObjectStore['openCursor'];
  otwórzKursorKluczy: IDBObjectStore['openKeyCursor'];
  włóż: IDBObjectStore['put'];
}
interface IDBOpenDBRequest {
  przyZablokowaniu: IDBOpenDBRequest['onblocked'];
  przyPotrzebieUaktualnienia: IDBOpenDBRequest['onupgradeneeded'];
}
interface IDBRequest<T = any> {
  readonly błąd: IDBRequest<T>['error'];
  przyBłędzie: IDBRequest<T>['onerror'];
  przyPowodzeniu: IDBRequest<T>['onsuccess'];
  readonly stanGotowości: IDBRequest<T>['readyState'];
  readonly wynik: IDBRequest<T>['result'];
  readonly źródło: IDBRequest<T>['source'];
  readonly transakcja: IDBRequest<T>['transaction'];
}
interface IDBTransaction {
  readonly bazaDanych: IDBTransaction['db'];
  readonly trwałość: IDBTransaction['durability'];
  readonly błąd: IDBTransaction['error'];
  readonly tryb: IDBTransaction['mode'];
  readonly nazwyMagazynówObiektów: IDBTransaction['objectStoreNames'];
  gdyPrzerwano: IDBTransaction['onabort'];
  przyUkończeniu: IDBTransaction['oncomplete'];
  przyBłędzie: IDBTransaction['onerror'];
  przerwij: IDBTransaction['abort'];
  zatwierdź: IDBTransaction['commit'];
  magazynObiektów: IDBTransaction['objectStore'];
}
interface IDBVersionChangeEvent {
  readonly nowaWersja: IDBVersionChangeEvent['newVersion'];
  readonly staraWersja: IDBVersionChangeEvent['oldVersion'];
}
interface IIRFilterNode {
  pobierzOdpowiedźCzęstotliwościową: IIRFilterNode['getFrequencyResponse'];
}
interface IdleDeadline {
  readonly czyMinąłLimitCzasu: IdleDeadline['didTimeout'];
  pozostałyCzas: IdleDeadline['timeRemaining'];
}
interface ImageBitmap {
  readonly wysokośćWłasna: ImageBitmap['height'];
  readonly szerokośćWłasna: ImageBitmap['width'];
  zamknij: ImageBitmap['close'];
}
interface ImageBitmapRenderingContext {
  readonly płótno: ImageBitmapRenderingContext['canvas'];
  przenieśZBitmapyObrazu: ImageBitmapRenderingContext['transferFromImageBitmap'];
}
interface ImageCapture {
  readonly ścieżkaMediów: ImageCapture['track'];
  // @tłumaczy getPhotoCapabilities
  pobierzMożliwościZdjęć(): Promise<(PhotoCapabilities & polskie.Wy_PhotoCapabilities)>;
  // @tłumaczy getPhotoSettings
  pobierzUstawieniaZdjęć(): Promise<(PhotoSettings & polskie.Wy_PhotoSettings)>;
  // @tłumaczy takePhoto
  zróbZdjęcie(photoSettings?: (PhotoSettings | polskie.We_PhotoSettings)): Promise<Blob>;
}
interface ImageData {
  readonly przestrzeńKolorów: ImageData['colorSpace'];
  readonly zawartośćDanych: ImageData['data'];
  readonly wysokośćWłasna: ImageData['height'];
  readonly szerokośćWłasna: ImageData['width'];
}
interface ImageDecoder {
  readonly kompletny: ImageDecoder['complete'];
  readonly ukończone: ImageDecoder['completed'];
  readonly listaŚcieżek: ImageDecoder['tracks'];
  readonly rodzajZdarzenia: ImageDecoder['type'];
  zamknij: ImageDecoder['close'];
  // @tłumaczy decode
  zdekoduj(options?: (ImageDecodeOptions | polskie.We_ImageDecodeOptions)): Promise<(ImageDecodeResult & polskie.Wy_ImageDecodeResult)>;
  zresetuj: ImageDecoder['reset'];
}
interface ImageTrack {
  readonly animowany: ImageTrack['animated'];
  readonly liczbaKlatek: ImageTrack['frameCount'];
  readonly liczbaPowtórzeńŚcieżki: ImageTrack['repetitionCount'];
  wybrany: ImageTrack['selected'];
}
interface ImageTrackList {
  readonly rozmiar: ImageTrackList['length'];
  readonly gotowość: ImageTrackList['ready'];
  readonly wybranyIndeks: ImageTrackList['selectedIndex'];
  readonly wybranaŚcieżka: ImageTrackList['selectedTrack'];
}
interface InputDeviceInfo {
  // @tłumaczy getCapabilities
  pobierzMożliwości(): (MediaTrackCapabilities & polskie.Wy_MediaTrackCapabilities);
}
interface InputEvent {
  readonly zawartośćDanych: InputEvent['data'];
  readonly przesyłDanych: InputEvent['dataTransfer'];
  readonly typWprowadzania: InputEvent['inputType'];
  readonly czyTrwaKompozycja: InputEvent['isComposing'];
  pobierzZakresyDocelowe: InputEvent['getTargetRanges'];
}
interface IntersectionObserver {
  readonly korzeńWędrówki: IntersectionObserver['root'];
  readonly marginesKorzenia: IntersectionObserver['rootMargin'];
  readonly progi: IntersectionObserver['thresholds'];
  rozłącz: IntersectionObserver['disconnect'];
  obserwuj: IntersectionObserver['observe'];
  pobierzZaległeRekordy: IntersectionObserver['takeRecords'];
  przestańObserwować: IntersectionObserver['unobserve'];
}
interface IntersectionObserverEntry {
  readonly prostokątCelu: IntersectionObserverEntry['boundingClientRect'];
  readonly stopieńPrzecięcia: IntersectionObserverEntry['intersectionRatio'];
  readonly prostokątPrzecięcia: IntersectionObserverEntry['intersectionRect'];
  readonly czyPrzecina: IntersectionObserverEntry['isIntersecting'];
  readonly graniceKorzenia: IntersectionObserverEntry['rootBounds'];
  readonly cel: IntersectionObserverEntry['target'];
  readonly czas: IntersectionObserverEntry['time'];
}
interface KeyboardEvent {
  readonly kodZnakowy: KeyboardEvent['charCode'];
  readonly czyTrwaKompozycja: KeyboardEvent['isComposing'];
  readonly numerKlawisza: KeyboardEvent['keyCode'];
  readonly lokalizacja: KeyboardEvent['location'];
  pobierzStanModyfikatora: KeyboardEvent['getModifierState'];
  zainicjujZdarzenieKlawiatury: KeyboardEvent['initKeyboardEvent'];
  readonly POŁOŻENIE_KLAWISZA_DOM_STANDARDOWE: KeyboardEvent['DOM_KEY_LOCATION_STANDARD'];
  readonly POŁOŻENIE_KLAWISZA_DOM_LEWE: KeyboardEvent['DOM_KEY_LOCATION_LEFT'];
  readonly POŁOŻENIE_KLAWISZA_DOM_PRAWE: KeyboardEvent['DOM_KEY_LOCATION_RIGHT'];
  readonly POŁOŻENIE_KLAWISZA_DOM_NUMERYCZNE: KeyboardEvent['DOM_KEY_LOCATION_NUMPAD'];
}
interface KeyframeEffect {
  sposóbSkładania: KeyframeEffect['composite'];
  składaniePowtórzeń: KeyframeEffect['iterationComposite'];
  pseudoelement: KeyframeEffect['pseudoElement'];
  cel: KeyframeEffect['target'];
  // @tłumaczy getKeyframes
  pobierzKlatkiKluczowe(): (ComputedKeyframe & polskie.Wy_ComputedKeyframe)[];
  // @tłumaczy setKeyframes
  ustawKlatkiKluczowe(keyframes: (Keyframe | polskie.We_Keyframe)[] | (PropertyIndexedKeyframes | polskie.We_PropertyIndexedKeyframes) | null): void;
}
interface LargestContentfulPaint {
  readonly czasZaładowania: LargestContentfulPaint['loadTime'];
  readonly czasRenderowania: LargestContentfulPaint['renderTime'];
  readonly rozmiar: LargestContentfulPaint['size'];
  naJSON: LargestContentfulPaint['toJSON'];
}
interface LinkStyle {
  readonly arkusz: LinkStyle['sheet'];
}
interface Location {
  readonly pochodzeniaPrzodków: Location['ancestorOrigins'];
  fragment: Location['hash'];
  gospodarz: Location['host'];
  nazwaGospodarza: Location['hostname'];
  adres: Location['href'];
  naCiąg: Location['toString'];
  readonly pochodzenie: Location['origin'];
  ścieżka: Location['pathname'];
  protokół: Location['protocol'];
  zapytanie: Location['search'];
  przypisz: Location['assign'];
  przeładuj: Location['reload'];
  zastąp: Location['replace'];
}
interface Lock {
  readonly tryb: Lock['mode'];
  readonly nazwa: Lock['name'];
}
interface LockManager {
  // @tłumaczy query
  odpytaj(): Promise<(LockManagerSnapshot & polskie.Wy_LockManagerSnapshot)>;
  // @tłumaczy request
  żądanie<T>(name: string, callback: LockGrantedCallback<T>): Promise<T>;
  żądanie<T>(name: string, options: (LockOptions | polskie.We_LockOptions), callback: LockGrantedCallback<T>): Promise<T>;
}
interface MIDIAccess {
  readonly wejścia: MIDIAccess['inputs'];
  przyZmianieStanu: MIDIAccess['onstatechange'];
  readonly wyjścia: MIDIAccess['outputs'];
  readonly sysexWłączony: MIDIAccess['sysexEnabled'];
}
interface MIDIInput {
  przyWiadomościMIDI: MIDIInput['onmidimessage'];
}
interface MIDIInputMap {
  dlaKażdego: MIDIInputMap['forEach'];
}
interface MIDIMessageEvent {
  readonly zawartośćDanych: MIDIMessageEvent['data'];
}
interface MIDIOutput {
  nadaj: MIDIOutput['send'];
}
interface MIDIOutputMap {
  dlaKażdego: MIDIOutputMap['forEach'];
}
interface MIDIPort {
  readonly połączenie: MIDIPort['connection'];
  readonly producent: MIDIPort['manufacturer'];
  readonly nazwa: MIDIPort['name'];
  przyZmianieStanu: MIDIPort['onstatechange'];
  readonly stan: MIDIPort['state'];
  readonly rodzajZdarzenia: MIDIPort['type'];
  readonly wersja: MIDIPort['version'];
  zamknij: MIDIPort['close'];
  otwórz: MIDIPort['open'];
}
interface MediaCapabilities {
  // @tłumaczy decodingInfo
  informacjeODekodowaniu(configuration: (MediaDecodingConfiguration | polskie.We_MediaDecodingConfiguration)): Promise<(MediaCapabilitiesDecodingInfo & polskie.Wy_MediaCapabilitiesDecodingInfo)>;
  // @tłumaczy encodingInfo
  informacjeOKodowaniu(configuration: (MediaEncodingConfiguration | polskie.We_MediaEncodingConfiguration)): Promise<(MediaCapabilitiesEncodingInfo & polskie.Wy_MediaCapabilitiesEncodingInfo)>;
}
interface MediaDeviceInfo {
  readonly identyfikatorUrządzenia: MediaDeviceInfo['deviceId'];
  readonly identyfikatorGrupy: MediaDeviceInfo['groupId'];
  readonly rodzaj: MediaDeviceInfo['kind'];
  readonly etykieta: MediaDeviceInfo['label'];
  naJSON: MediaDeviceInfo['toJSON'];
}
interface MediaDevices {
  przyZmianieUrządzeń: MediaDevices['ondevicechange'];
  wyliczUrządzenia: MediaDevices['enumerateDevices'];
  // @tłumaczy getDisplayMedia
  pobierzObrazEkranu(options?: (DisplayMediaStreamOptions | polskie.We_DisplayMediaStreamOptions)): Promise<MediaStream>;
  // @tłumaczy getSupportedConstraints
  pobierzObsługiwaneOgraniczenia(): (MediaTrackSupportedConstraints & polskie.Wy_MediaTrackSupportedConstraints);
  // @tłumaczy getUserMedia
  pobierzMediaUżytkownika(constraints?: (MediaStreamConstraints | polskie.We_MediaStreamConstraints)): Promise<MediaStream>;
}
interface MediaElementAudioSourceNode {
  readonly elementMediów: MediaElementAudioSourceNode['mediaElement'];
}
interface MediaEncryptedEvent {
  readonly daneInicjalizacji: MediaEncryptedEvent['initData'];
  readonly typDanychInicjalizacji: MediaEncryptedEvent['initDataType'];
}
interface MediaError {
  readonly kodKlawisza: MediaError['code'];
  readonly komunikat: MediaError['message'];
  readonly BŁĄD_MEDIÓW_PRZERWANO: MediaError['MEDIA_ERR_ABORTED'];
  readonly BŁĄD_MEDIÓW_SIECI: MediaError['MEDIA_ERR_NETWORK'];
  readonly BŁĄD_MEDIÓW_DEKODOWANIA: MediaError['MEDIA_ERR_DECODE'];
  readonly BŁĄD_MEDIÓW_NIEOBSŁUGIWANE_ŹRÓDŁO: MediaError['MEDIA_ERR_SRC_NOT_SUPPORTED'];
}
interface MediaKeyMessageEvent {
  readonly komunikat: MediaKeyMessageEvent['message'];
  readonly typWiadomości: MediaKeyMessageEvent['messageType'];
}
interface MediaKeySession {
  readonly zamknięty: MediaKeySession['closed'];
  readonly wygaśnięcie: MediaKeySession['expiration'];
  readonly statusyKluczy: MediaKeySession['keyStatuses'];
  przyZmianieStatusówKluczy: MediaKeySession['onkeystatuseschange'];
  przyWiadomości: MediaKeySession['onmessage'];
  readonly idSesji: MediaKeySession['sessionId'];
  zamknij: MediaKeySession['close'];
  wygenerujŻądanie: MediaKeySession['generateRequest'];
  załaduj: MediaKeySession['load'];
  usuń: MediaKeySession['remove'];
  zaktualizuj: MediaKeySession['update'];
}
interface MediaKeyStatusMap {
  readonly rozmiar: MediaKeyStatusMap['size'];
  pobierz: MediaKeyStatusMap['get'];
  ma: MediaKeyStatusMap['has'];
  dlaKażdego: MediaKeyStatusMap['forEach'];
  pary: MediaKeyStatusMap['entries'];
  klucze: MediaKeyStatusMap['keys'];
  wartości: MediaKeyStatusMap['values'];
}
interface MediaKeySystemAccess {
  readonly systemKluczy: MediaKeySystemAccess['keySystem'];
  utwórzKluczeMediów: MediaKeySystemAccess['createMediaKeys'];
  // @tłumaczy getConfiguration
  pobierzKonfigurację(): (MediaKeySystemConfiguration & polskie.Wy_MediaKeySystemConfiguration);
}
interface MediaKeys {
  utwórzSesję: MediaKeys['createSession'];
  // @tłumaczy getStatusForPolicy
  pobierzStatusDlaPolityki(policy?: (MediaKeysPolicy | polskie.We_MediaKeysPolicy)): Promise<MediaKeyStatus>;
  ustawCertyfikatSerwera: MediaKeys['setServerCertificate'];
}
interface MediaList {
  readonly rozmiar: MediaList['length'];
  tekstMediów: MediaList['mediaText'];
  naCiąg: MediaList['toString'];
  dołączNośnik: MediaList['appendMedium'];
  skasujNośnik: MediaList['deleteMedium'];
  elementNaPozycji: MediaList['item'];
}
interface MediaMetadata {
  wykonawca: MediaMetadata['artist'];
  // @tłumaczy artwork
  okładka: ReadonlyArray<(MediaImage & polskie.Wy_MediaImage)>;
  tytuł: MediaMetadata['title'];
}
interface MediaQueryList {
  readonly pasuje: MediaQueryList['matches'];
  przyZmianie: MediaQueryList['onchange'];
}
interface MediaQueryListEvent {
  readonly pasuje: MediaQueryListEvent['matches'];
}
interface MediaRecorder {
  readonly bityDźwiękuNaSekundę: MediaRecorder['audioBitsPerSecond'];
  readonly typMIME: MediaRecorder['mimeType'];
  przyDostępnychDanych: MediaRecorder['ondataavailable'];
  przyBłędzie: MediaRecorder['onerror'];
  przyWstrzymaniu: MediaRecorder['onpause'];
  przyWznowieniu: MediaRecorder['onresume'];
  przyRozpoczęciu: MediaRecorder['onstart'];
  przyZatrzymaniu: MediaRecorder['onstop'];
  readonly stan: MediaRecorder['state'];
  readonly strumień: MediaRecorder['stream'];
  readonly bityWideoNaSekundę: MediaRecorder['videoBitsPerSecond'];
  wstrzymaj: MediaRecorder['pause'];
  zażądajDanych: MediaRecorder['requestData'];
  wznów: MediaRecorder['resume'];
  rozpocznij: MediaRecorder['start'];
  zatrzymaj: MediaRecorder['stop'];
}
interface MediaSession {
  metadane: MediaSession['metadata'];
  stanOdtwarzania: MediaSession['playbackState'];
  // @tłumaczy setActionHandler
  ustawObsługęAkcji(action: MediaSessionAction, handler: MediaSessionActionHandler | null): void;
  ustawAktywnośćKamery: MediaSession['setCameraActive'];
  ustawAktywnośćMikrofonu: MediaSession['setMicrophoneActive'];
  // @tłumaczy setPositionState
  ustawStanPozycji(state?: (MediaPositionState | polskie.We_MediaPositionState)): void;
}
interface MediaSource {
  readonly aktywneBuforyŹródłowe: MediaSource['activeSourceBuffers'];
  czasTrwania: MediaSource['duration'];
  przyZamknięciuŹródła: MediaSource['onsourceclose'];
  przyZakończeniuŹródła: MediaSource['onsourceended'];
  przyOtwarciuŹródła: MediaSource['onsourceopen'];
  readonly stanGotowości: MediaSource['readyState'];
  readonly buforyŹródłowe: MediaSource['sourceBuffers'];
  dodajBuforŹródłowy: MediaSource['addSourceBuffer'];
  wyczyśćPrzewijalnyZakresNaŻywo: MediaSource['clearLiveSeekableRange'];
  koniecStrumienia: MediaSource['endOfStream'];
  usuńBuforŹródłowy: MediaSource['removeSourceBuffer'];
  ustawPrzewijalnyZakresNaŻywo: MediaSource['setLiveSeekableRange'];
}
interface MediaStream {
  readonly aktywny: MediaStream['active'];
  przyDodaniuŚcieżki: MediaStream['onaddtrack'];
  przyUsunięciuŚcieżki: MediaStream['onremovetrack'];
  dodajŚcieżkę: MediaStream['addTrack'];
  klonuj: MediaStream['clone'];
  pobierzŚcieżkiDźwiękowe: MediaStream['getAudioTracks'];
  pobierzŚcieżkęPoId: MediaStream['getTrackById'];
  pobierzŚcieżki: MediaStream['getTracks'];
  pobierzŚcieżkiWideo: MediaStream['getVideoTracks'];
  usuńŚcieżkę: MediaStream['removeTrack'];
}
interface MediaStreamAudioDestinationNode {
  readonly strumień: MediaStreamAudioDestinationNode['stream'];
}
interface MediaStreamAudioSourceNode {
  readonly strumieńMediów: MediaStreamAudioSourceNode['mediaStream'];
}
interface MediaStreamTrack {
  wskazówkaOZawartości: MediaStreamTrack['contentHint'];
  włączony: MediaStreamTrack['enabled'];
  readonly rodzaj: MediaStreamTrack['kind'];
  readonly etykieta: MediaStreamTrack['label'];
  readonly wyciszony: MediaStreamTrack['muted'];
  przyZakończeniu: MediaStreamTrack['onended'];
  przyWyciszeniu: MediaStreamTrack['onmute'];
  przyWyłączeniuWyciszenia: MediaStreamTrack['onunmute'];
  readonly stanGotowości: MediaStreamTrack['readyState'];
  // @tłumaczy applyConstraints
  zastosujOgraniczenia(constraints?: (MediaTrackConstraints | polskie.We_MediaTrackConstraints)): Promise<void>;
  klonuj: MediaStreamTrack['clone'];
  // @tłumaczy getCapabilities
  pobierzMożliwości(): (MediaTrackCapabilities & polskie.Wy_MediaTrackCapabilities);
  // @tłumaczy getConstraints
  pobierzOgraniczenia(): (MediaTrackConstraints & polskie.Wy_MediaTrackConstraints);
  // @tłumaczy getSettings
  pobierzUstawienia(): (MediaTrackSettings & polskie.Wy_MediaTrackSettings);
  zatrzymaj: MediaStreamTrack['stop'];
}
interface MediaStreamTrackEvent {
  readonly ścieżkaMediów: MediaStreamTrackEvent['track'];
}
interface MessageEvent<T = any> {
  readonly zawartośćDanych: MessageEvent<T>['data'];
  readonly idOstatniegoZdarzenia: MessageEvent<T>['lastEventId'];
  readonly pochodzenie: MessageEvent<T>['origin'];
  readonly porty: MessageEvent<T>['ports'];
  readonly źródło: MessageEvent<T>['source'];
  zainicjujZdarzenieWiadomości: MessageEvent<T>['initMessageEvent'];
}
interface MessageEventTarget<T> {
  przyWiadomości: MessageEventTarget<T>['onmessage'];
  przyBłędzieWiadomości: MessageEventTarget<T>['onmessageerror'];
}
interface MessagePort {
  zamknij: MessagePort['close'];
  // @tłumaczy postMessage
  wyślijWiadomość(message: any, transfer: Transferable[]): void;
  wyślijWiadomość(message: any, options?: (StructuredSerializeOptions | polskie.We_StructuredSerializeOptions)): void;
  rozpocznij: MessagePort['start'];
}
interface MimeType {
  readonly opis: MimeType['description'];
  readonly włączonaWtyczka: MimeType['enabledPlugin'];
  readonly przyrostki: MimeType['suffixes'];
  readonly rodzajZdarzenia: MimeType['type'];
}
interface MimeTypeArray {
  readonly rozmiar: MimeTypeArray['length'];
  elementNaPozycji: MimeTypeArray['item'];
  nazwanyElement: MimeTypeArray['namedItem'];
}
interface MouseEvent {
  readonly zAlt: MouseEvent['altKey'];
  readonly przyciski: MouseEvent['buttons'];
  readonly zCtrl: MouseEvent['ctrlKey'];
  readonly pozycjaWarstwyX: MouseEvent['layerX'];
  readonly pozycjaWarstwyY: MouseEvent['layerY'];
  readonly zMeta: MouseEvent['metaKey'];
  readonly ruchX: MouseEvent['movementX'];
  readonly ruchY: MouseEvent['movementY'];
  readonly przesunięcieX: MouseEvent['offsetX'];
  readonly przesunięcieY: MouseEvent['offsetY'];
  readonly pozycjaNaStronieX: MouseEvent['pageX'];
  readonly pozycjaNaStronieY: MouseEvent['pageY'];
  readonly powiązanyCel: MouseEvent['relatedTarget'];
  readonly pozycjaNaEkranieX: MouseEvent['screenX'];
  readonly pozycjaNaEkranieY: MouseEvent['screenY'];
  readonly zShift: MouseEvent['shiftKey'];
  pobierzStanModyfikatora: MouseEvent['getModifierState'];
  zainicjujZdarzenieMyszy: MouseEvent['initMouseEvent'];
}
interface MutationObserver {
  rozłącz: MutationObserver['disconnect'];
  // @tłumaczy observe
  obserwuj(target: Node, options?: (MutationObserverInit | polskie.We_MutationObserverInit)): void;
  pobierzZaległeRekordy: MutationObserver['takeRecords'];
}
interface MutationRecord {
  readonly dodaneWęzły: MutationRecord['addedNodes'];
  readonly nazwaAtrybutu: MutationRecord['attributeName'];
  readonly przestrzeńNazwAtrybutu: MutationRecord['attributeNamespace'];
  readonly następnyWęzeł: MutationRecord['nextSibling'];
  readonly staraWartość: MutationRecord['oldValue'];
  readonly poprzedniWęzeł: MutationRecord['previousSibling'];
  readonly usunięteWęzły: MutationRecord['removedNodes'];
  readonly cel: MutationRecord['target'];
  readonly rodzajZdarzenia: MutationRecord['type'];
}
interface NamedNodeMap {
  readonly rozmiar: NamedNodeMap['length'];
  pobierzNazwanyElement: NamedNodeMap['getNamedItem'];
  pobierzNazwanyElementNS: NamedNodeMap['getNamedItemNS'];
  elementNaPozycji: NamedNodeMap['item'];
  usuńNazwanyElement: NamedNodeMap['removeNamedItem'];
  usuńNazwanyElementNS: NamedNodeMap['removeNamedItemNS'];
  ustawNazwanyElement: NamedNodeMap['setNamedItem'];
  ustawNazwanyElementNS: NamedNodeMap['setNamedItemNS'];
}
interface NavigationActivation {
  readonly wpis: NavigationActivation['entry'];
  readonly zeŹródła: NavigationActivation['from'];
  readonly typNawigacji: NavigationActivation['navigationType'];
}
interface NavigationHistoryEntry {
  readonly numerIndeksu: NavigationHistoryEntry['index'];
  readonly klucz: NavigationHistoryEntry['key'];
  przyZwolnieniu: NavigationHistoryEntry['ondispose'];
  readonly tenSamDokument: NavigationHistoryEntry['sameDocument'];
  pobierzStan: NavigationHistoryEntry['getState'];
}
interface NavigationPreloadManager {
  dezaktywuj: NavigationPreloadManager['disable'];
  aktywuj: NavigationPreloadManager['enable'];
  // @tłumaczy getState
  pobierzStan(): Promise<(NavigationPreloadState & polskie.Wy_NavigationPreloadState)>;
  ustawWartośćNagłówka: NavigationPreloadManager['setHeaderValue'];
}
interface Navigator {
  readonly schowek: Navigator['clipboard'];
  readonly daneUwierzytelniające: Navigator['credentials'];
  readonly nieŚledź: Navigator['doNotTrack'];
  readonly geolokalizacja: Navigator['geolocation'];
  readonly logowanie: Navigator['login'];
  readonly maksPunktówDotyku: Navigator['maxTouchPoints'];
  readonly możliwościMediów: Navigator['mediaCapabilities'];
  readonly urządzeniaMultimedialne: Navigator['mediaDevices'];
  readonly sesjaMediów: Navigator['mediaSession'];
  readonly uprawnienia: Navigator['permissions'];
  readonly pracownikUsługi: Navigator['serviceWorker'];
  readonly aktywacjaUżytkownika: Navigator['userActivation'];
  readonly blokadaWybudzenia: Navigator['wakeLock'];
  // @tłumaczy canShare
  czyMożnaUdostępnić(data?: (ShareData | polskie.We_ShareData)): boolean;
  pobierzKontroleryGier: Navigator['getGamepads'];
  // @tłumaczy requestMIDIAccess
  zażądajDostępuMIDI(options?: (MIDIOptions | polskie.We_MIDIOptions)): Promise<MIDIAccess>;
  // @tłumaczy requestMediaKeySystemAccess
  zażądajDostępuDoSystemuKluczyMediów(keySystem: string, supportedConfigurations: (MediaKeySystemConfiguration | polskie.We_MediaKeySystemConfiguration)[]): Promise<MediaKeySystemAccess>;
  zażądajDostępuDoSystemuKluczyMediów(keySystem: string, supportedConfigurations: Iterable<(MediaKeySystemConfiguration | polskie.We_MediaKeySystemConfiguration)>): Promise<MediaKeySystemAccess>;
  wyślijSygnalizator: Navigator['sendBeacon'];
  // @tłumaczy share
  udostępnij(data?: (ShareData | polskie.We_ShareData)): Promise<void>;
  wibruj: Navigator['vibrate'];
}
interface NavigatorAutomationInformation {
  readonly sterowanyAutomatycznie: NavigatorAutomationInformation['webdriver'];
}
interface NavigatorBadge {
  wyczyśćOdznakęAplikacji: NavigatorBadge['clearAppBadge'];
  ustawOdznakęAplikacji: NavigatorBadge['setAppBadge'];
}
interface NavigatorConcurrentHardware {
  readonly współbieżnośćSprzętowa: NavigatorConcurrentHardware['hardwareConcurrency'];
}
interface NavigatorContentUtils {
  zarejestrujObsługęProtokołu: NavigatorContentUtils['registerProtocolHandler'];
}
interface NavigatorCookies {
  readonly ciasteczkaWłączone: NavigatorCookies['cookieEnabled'];
}
interface NavigatorID {
  readonly kodowaNazwaAplikacji: NavigatorID['appCodeName'];
  readonly nazwaAplikacji: NavigatorID['appName'];
  readonly wersjaAplikacji: NavigatorID['appVersion'];
  readonly platforma: NavigatorID['platform'];
  readonly produkt: NavigatorID['product'];
  readonly podwersjaProduktu: NavigatorID['productSub'];
  readonly agentUżytkownika: NavigatorID['userAgent'];
  readonly dostawca: NavigatorID['vendor'];
  readonly podwersjaDostawcy: NavigatorID['vendorSub'];
}
interface NavigatorLanguage {
  readonly język: NavigatorLanguage['language'];
  readonly języki: NavigatorLanguage['languages'];
}
interface NavigatorLocks {
  readonly blokady: NavigatorLocks['locks'];
}
interface NavigatorLogin {
  ustawStatus: NavigatorLogin['setStatus'];
}
interface NavigatorOnLine {
  readonly czyPołączonyZSiecią: NavigatorOnLine['onLine'];
}
interface NavigatorPlugins {
  readonly typyMIME: NavigatorPlugins['mimeTypes'];
  readonly przeglądarkaPDFWłączona: NavigatorPlugins['pdfViewerEnabled'];
  readonly wtyczki: NavigatorPlugins['plugins'];
  czyJavaWłączona: NavigatorPlugins['javaEnabled'];
}
interface NavigatorStorage {
  readonly zmianaPamięci: NavigatorStorage['storage'];
}
interface Node {
  readonly bazowyURI: Node['baseURI'];
  porównajPozycjęWDokumencie: Node['compareDocumentPosition'];
  // @tłumaczy getRootNode
  pobierzWęzełGłówny(options?: (GetRootNodeOptions | polskie.We_GetRootNodeOptions)): Node;
  czyDomyślnaPrzestrzeńNazw: Node['isDefaultNamespace'];
  znajdźURIPrzestrzeniNazw: Node['lookupNamespaceURI'];
  znajdźPrzedrostek: Node['lookupPrefix'];
  readonly WĘZEŁ_ELEMENTU: Node['ELEMENT_NODE'];
  readonly WĘZEŁ_ATRYBUTU: Node['ATTRIBUTE_NODE'];
  readonly WĘZEŁ_TEKSTOWY: Node['TEXT_NODE'];
  readonly WĘZEŁ_SEKCJI_CDATA: Node['CDATA_SECTION_NODE'];
  readonly WĘZEŁ_ODWOŁANIA_DO_ENCJI: Node['ENTITY_REFERENCE_NODE'];
  readonly WĘZEŁ_ENCJI: Node['ENTITY_NODE'];
  readonly WĘZEŁ_INSTRUKCJI_PRZETWARZANIA: Node['PROCESSING_INSTRUCTION_NODE'];
  readonly WĘZEŁ_KOMENTARZA: Node['COMMENT_NODE'];
  readonly WĘZEŁ_DOKUMENTU: Node['DOCUMENT_NODE'];
  readonly WĘZEŁ_TYPU_DOKUMENTU: Node['DOCUMENT_TYPE_NODE'];
  readonly WĘZEŁ_FRAGMENTU_DOKUMENTU: Node['DOCUMENT_FRAGMENT_NODE'];
  readonly WĘZEŁ_NOTACJI: Node['NOTATION_NODE'];
  readonly POZYCJA_W_DOKUMENCIE_ROZŁĄCZONY: Node['DOCUMENT_POSITION_DISCONNECTED'];
  readonly POZYCJA_W_DOKUMENCIE_POPRZEDZAJĄCY: Node['DOCUMENT_POSITION_PRECEDING'];
  readonly POZYCJA_W_DOKUMENCIE_NASTĘPUJĄCY: Node['DOCUMENT_POSITION_FOLLOWING'];
  readonly POZYCJA_W_DOKUMENCIE_ZAWIERA: Node['DOCUMENT_POSITION_CONTAINS'];
  readonly POZYCJA_W_DOKUMENCIE_ZAWARTY_W: Node['DOCUMENT_POSITION_CONTAINED_BY'];
  readonly POZYCJA_W_DOKUMENCIE_ZALEŻNA_OD_IMPLEMENTACJI: Node['DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC'];
}
interface NodeIterator {
  readonly filtruj: NodeIterator['filter'];
  readonly wskaźnikPrzedWęzłemOdniesienia: NodeIterator['pointerBeforeReferenceNode'];
  readonly węzełOdniesienia: NodeIterator['referenceNode'];
  readonly korzeńWędrówki: NodeIterator['root'];
  readonly coPokazywać: NodeIterator['whatToShow'];
  odłącz: NodeIterator['detach'];
  następnyWęzełWędrówki: NodeIterator['nextNode'];
  poprzedniWęzełWędrówki: NodeIterator['previousNode'];
}
interface NodeList {
  readonly rozmiar: NodeList['length'];
  elementNaPozycji: NodeList['item'];
  dlaKażdego: NodeList['forEach'];
  pary: NodeList['entries'];
  klucze: NodeList['keys'];
  wartości: NodeList['values'];
}
interface NodeListOf<TNode extends Node> {
  elementNaPozycji: NodeListOf<TNode>['item'];
  dlaKażdego: NodeListOf<TNode>['forEach'];
  pary: NodeListOf<TNode>['entries'];
  klucze: NodeListOf<TNode>['keys'];
  wartości: NodeListOf<TNode>['values'];
}
interface NonDocumentTypeChildNode {
  readonly następnyElement: NonDocumentTypeChildNode['nextElementSibling'];
  readonly poprzedniElement: NonDocumentTypeChildNode['previousElementSibling'];
}
interface NonElementParentNode {
  znajdźPoId: NonElementParentNode['getElementById'];
}
interface Notification {
  readonly odznaka: Notification['badge'];
  readonly treść: Notification['body'];
  readonly zawartośćDanych: Notification['data'];
  readonly obejrzyj: Notification['dir'];
  readonly ikona: Notification['icon'];
  readonly kodJęzyka: Notification['lang'];
  przyKliknięciu: Notification['onclick'];
  przyZamknięciu: Notification['onclose'];
  przyBłędzie: Notification['onerror'];
  przyPokazaniu: Notification['onshow'];
  readonly wymagaInterakcji: Notification['requireInteraction'];
  readonly cichy: Notification['silent'];
  readonly etykietaGrupująca: Notification['tag'];
  readonly tytuł: Notification['title'];
  zamknij: Notification['close'];
}
interface OfflineAudioCompletionEvent {
  readonly wyrenderowanyBufor: OfflineAudioCompletionEvent['renderedBuffer'];
}
interface OfflineAudioContext {
  readonly rozmiar: OfflineAudioContext['length'];
  przyUkończeniu: OfflineAudioContext['oncomplete'];
  wznów: OfflineAudioContext['resume'];
  rozpocznijRenderowanie: OfflineAudioContext['startRendering'];
  zawieś: OfflineAudioContext['suspend'];
}
interface OffscreenCanvas {
  wysokośćWłasna: OffscreenCanvas['height'];
  przyUtracieKontekstu: OffscreenCanvas['oncontextlost'];
  przyPrzywróceniuKontekstu: OffscreenCanvas['oncontextrestored'];
  szerokośćWłasna: OffscreenCanvas['width'];
  // @tłumaczy convertToBlob
  przekształćNaBlob(options?: (ImageEncodeOptions | polskie.We_ImageEncodeOptions)): Promise<Blob>;
  pobierzKontekst: OffscreenCanvas['getContext'];
  przenieśDoBitmapyObrazu: OffscreenCanvas['transferToImageBitmap'];
}
interface OffscreenCanvasRenderingContext2D {
  readonly płótno: OffscreenCanvasRenderingContext2D['canvas'];
}
interface OscillatorNode {
  readonly odstrojenie: OscillatorNode['detune'];
  readonly częstotliwość: OscillatorNode['frequency'];
  rodzajZdarzenia: OscillatorNode['type'];
  ustawFalęOkresową: OscillatorNode['setPeriodicWave'];
}
interface OverconstrainedError {
  readonly ograniczenie: OverconstrainedError['constraint'];
}
interface PageRevealEvent {
  readonly przejścieWidoku: PageRevealEvent['viewTransition'];
}
interface PageSwapEvent {
  readonly aktywacja: PageSwapEvent['activation'];
  readonly przejścieWidoku: PageSwapEvent['viewTransition'];
}
interface PageTransitionEvent {
  readonly czyUtrwalone: PageTransitionEvent['persisted'];
}
interface PannerNode {
  wewnętrznyKątStożka: PannerNode['coneInnerAngle'];
  zewnętrznyKątStożka: PannerNode['coneOuterAngle'];
  zewnętrzneWzmocnienieStożka: PannerNode['coneOuterGain'];
  modelOdległości: PannerNode['distanceModel'];
  maksOdległość: PannerNode['maxDistance'];
  readonly orientacjaX: PannerNode['orientationX'];
  readonly orientacjaY: PannerNode['orientationY'];
  readonly orientacjaZ: PannerNode['orientationZ'];
  modelPanoramowania: PannerNode['panningModel'];
  readonly pozycjaDźwiękuX: PannerNode['positionX'];
  readonly pozycjaDźwiękuY: PannerNode['positionY'];
  readonly pozycjaDźwiękuZ: PannerNode['positionZ'];
  odległośćOdniesienia: PannerNode['refDistance'];
  współczynnikZanikania: PannerNode['rolloffFactor'];
  ustawOrientację: PannerNode['setOrientation'];
  ustawPozycję: PannerNode['setPosition'];
}
interface ParentNode {
  readonly liczbaDzieci: ParentNode['childElementCount'];
  readonly dzieci: ParentNode['children'];
  readonly pierwszeDziecko: ParentNode['firstElementChild'];
  readonly ostatnieDziecko: ParentNode['lastElementChild'];
  dołącz: ParentNode['append'];
  dołączNaPoczątek: ParentNode['prepend'];
  znajdź: ParentNode['querySelector'];
  znajdźWszystkie: ParentNode['querySelectorAll'];
  zastąpDzieci: ParentNode['replaceChildren'];
}
interface Path2D {
  // @tłumaczy addPath
  dodajŚcieżkęRysunku(path: Path2D, transform?: (DOMMatrix2DInit | polskie.We_DOMMatrix2DInit)): void;
}
interface PaymentAddress {
  readonly liniaAdresu: PaymentAddress['addressLine'];
  readonly miasto: PaymentAddress['city'];
  readonly kraj: PaymentAddress['country'];
  readonly miejscowośćZależna: PaymentAddress['dependentLocality'];
  readonly organizacja: PaymentAddress['organization'];
  readonly telefon: PaymentAddress['phone'];
  readonly kodPocztowy: PaymentAddress['postalCode'];
  readonly odbiorca: PaymentAddress['recipient'];
  readonly kodSortowniczy: PaymentAddress['sortingCode'];
  naJSON: PaymentAddress['toJSON'];
}
interface PaymentMethodChangeEvent {
  readonly szczegółyMetody: PaymentMethodChangeEvent['methodDetails'];
  readonly nazwaMetody: PaymentMethodChangeEvent['methodName'];
}
interface PaymentRequest {
  przyZmianieMetodyPłatności: PaymentRequest['onpaymentmethodchange'];
  przyZmianieAdresuDostawy: PaymentRequest['onshippingaddresschange'];
  przyZmianieOpcjiDostawy: PaymentRequest['onshippingoptionchange'];
  readonly adresDostawy: PaymentRequest['shippingAddress'];
  readonly opcjaDostawy: PaymentRequest['shippingOption'];
  readonly typDostawy: PaymentRequest['shippingType'];
  przerwij: PaymentRequest['abort'];
  możeDokonaćPłatności: PaymentRequest['canMakePayment'];
  // @tłumaczy show
  pokaż(detailsPromise?: (PaymentDetailsUpdate | polskie.We_PaymentDetailsUpdate) | PromiseLike<(PaymentDetailsUpdate | polskie.We_PaymentDetailsUpdate)>): Promise<PaymentResponse>;
}
interface PaymentRequestUpdateEvent {
  // @tłumaczy updateWith
  zaktualizujDanymi(detailsPromise: (PaymentDetailsUpdate | polskie.We_PaymentDetailsUpdate) | PromiseLike<(PaymentDetailsUpdate | polskie.We_PaymentDetailsUpdate)>): void;
}
interface PaymentResponse {
  readonly szczegóły: PaymentResponse['details'];
  readonly nazwaMetody: PaymentResponse['methodName'];
  przyZmianieDanychPłatnika: PaymentResponse['onpayerdetailchange'];
  readonly emailPłatnika: PaymentResponse['payerEmail'];
  readonly nazwaPłatnika: PaymentResponse['payerName'];
  readonly telefonPłatnika: PaymentResponse['payerPhone'];
  readonly idŻądania: PaymentResponse['requestId'];
  readonly adresDostawy: PaymentResponse['shippingAddress'];
  readonly opcjaDostawy: PaymentResponse['shippingOption'];
  kompletny: PaymentResponse['complete'];
  // @tłumaczy retry
  spróbujPonownie(errorFields?: (PaymentValidationErrors | polskie.We_PaymentValidationErrors)): Promise<void>;
  naJSON: PaymentResponse['toJSON'];
}
interface Performance {
  readonly liczbyZdarzeń: Performance['eventCounts'];
  readonly nawigacja: Performance['navigation'];
  przyZapełnieniuBuforaCzasówZasobów: Performance['onresourcetimingbufferfull'];
  readonly początekPomiaruCzasu: Performance['timeOrigin'];
  readonly pomiaryCzasu: Performance['timing'];
  wyczyśćZnaczniki: Performance['clearMarks'];
  wyczyśćPomiary: Performance['clearMeasures'];
  wyczyśćCzasyZasobów: Performance['clearResourceTimings'];
  pobierzWpisy: Performance['getEntries'];
  pobierzWpisyPoNazwie: Performance['getEntriesByName'];
  pobierzWpisyPoTypie: Performance['getEntriesByType'];
  // @tłumaczy mark
  oznacz(markName: string, markOptions?: (PerformanceMarkOptions | polskie.We_PerformanceMarkOptions)): PerformanceMark;
  // @tłumaczy measure
  zmierz(measureName: string, startOrMeasureOptions?: string | (PerformanceMeasureOptions | polskie.We_PerformanceMeasureOptions), endMark?: string): PerformanceMeasure;
  teraz: Performance['now'];
  ustawRozmiarBuforaCzasówZasobów: Performance['setResourceTimingBufferSize'];
  naJSON: Performance['toJSON'];
}
interface PerformanceEntry {
  readonly czasTrwania: PerformanceEntry['duration'];
  readonly typWpisu: PerformanceEntry['entryType'];
  readonly nazwa: PerformanceEntry['name'];
  readonly czasPoczątkowy: PerformanceEntry['startTime'];
  naJSON: PerformanceEntry['toJSON'];
}
interface PerformanceEventTiming {
  readonly możnaAnulować: PerformanceEventTiming['cancelable'];
  readonly koniecPrzetwarzania: PerformanceEventTiming['processingEnd'];
  readonly początekPrzetwarzania: PerformanceEventTiming['processingStart'];
  readonly cel: PerformanceEventTiming['target'];
  naJSON: PerformanceEventTiming['toJSON'];
}
interface PerformanceMark {
  readonly szczegół: PerformanceMark['detail'];
}
interface PerformanceMeasure {
  readonly szczegół: PerformanceMeasure['detail'];
}
interface PerformanceNavigation {
  readonly liczbaPrzekierowań: PerformanceNavigation['redirectCount'];
  readonly rodzajZdarzenia: PerformanceNavigation['type'];
  naJSON: PerformanceNavigation['toJSON'];
  readonly TYP_NAWIGACJA: PerformanceNavigation['TYPE_NAVIGATE'];
  readonly TYP_PRZEŁADOWANIE: PerformanceNavigation['TYPE_RELOAD'];
  readonly TYP_WSTECZ_NAPRZÓD: PerformanceNavigation['TYPE_BACK_FORWARD'];
  readonly TYP_ZAREZERWOWANY: PerformanceNavigation['TYPE_RESERVED'];
}
interface PerformanceNavigationTiming {
  readonly domKompletny: PerformanceNavigationTiming['domComplete'];
  readonly koniecZdarzeniaGotowościDokumentu: PerformanceNavigationTiming['domContentLoadedEventEnd'];
  readonly początekZdarzeniaGotowościDokumentu: PerformanceNavigationTiming['domContentLoadedEventStart'];
  readonly domInteraktywny: PerformanceNavigationTiming['domInteractive'];
  readonly koniecZdarzeniaZaładowania: PerformanceNavigationTiming['loadEventEnd'];
  readonly początekZdarzeniaZaładowania: PerformanceNavigationTiming['loadEventStart'];
  readonly liczbaPrzekierowań: PerformanceNavigationTiming['redirectCount'];
  readonly rodzajZdarzenia: PerformanceNavigationTiming['type'];
  readonly koniecZdarzeniaOpuszczenia: PerformanceNavigationTiming['unloadEventEnd'];
  readonly początekZdarzeniaOpuszczenia: PerformanceNavigationTiming['unloadEventStart'];
  naJSON: PerformanceNavigationTiming['toJSON'];
}
interface PerformanceObserver {
  rozłącz: PerformanceObserver['disconnect'];
  // @tłumaczy observe
  obserwuj(options?: (PerformanceObserverInit | polskie.We_PerformanceObserverInit)): void;
  pobierzZaległeRekordy: PerformanceObserver['takeRecords'];
}
interface PerformanceObserverEntryList {
  pobierzWpisy: PerformanceObserverEntryList['getEntries'];
  pobierzWpisyPoNazwie: PerformanceObserverEntryList['getEntriesByName'];
  pobierzWpisyPoTypie: PerformanceObserverEntryList['getEntriesByType'];
}
interface PerformanceResourceTiming {
  readonly koniecŁączenia: PerformanceResourceTiming['connectEnd'];
  readonly początekŁączenia: PerformanceResourceTiming['connectStart'];
  readonly rozmiarZdekodowanejTreści: PerformanceResourceTiming['decodedBodySize'];
  readonly koniecWyszukiwaniaDomeny: PerformanceResourceTiming['domainLookupEnd'];
  readonly początekWyszukiwaniaDomeny: PerformanceResourceTiming['domainLookupStart'];
  readonly rozmiarZakodowanejTreści: PerformanceResourceTiming['encodedBodySize'];
  readonly początekPobierania: PerformanceResourceTiming['fetchStart'];
  readonly typInicjatora: PerformanceResourceTiming['initiatorType'];
  readonly protokółNastępnegoSkoku: PerformanceResourceTiming['nextHopProtocol'];
  readonly koniecPrzekierowania: PerformanceResourceTiming['redirectEnd'];
  readonly początekPrzekierowania: PerformanceResourceTiming['redirectStart'];
  readonly początekŻądania: PerformanceResourceTiming['requestStart'];
  readonly koniecOdpowiedzi: PerformanceResourceTiming['responseEnd'];
  readonly początekOdpowiedzi: PerformanceResourceTiming['responseStart'];
  readonly statusOdpowiedzi: PerformanceResourceTiming['responseStatus'];
  readonly początekBezpiecznegoPołączenia: PerformanceResourceTiming['secureConnectionStart'];
  readonly czasySerwera: PerformanceResourceTiming['serverTiming'];
  readonly rozmiarTransferu: PerformanceResourceTiming['transferSize'];
  readonly startPracownika: PerformanceResourceTiming['workerStart'];
  naJSON: PerformanceResourceTiming['toJSON'];
}
interface PerformanceServerTiming {
  readonly opis: PerformanceServerTiming['description'];
  readonly czasTrwania: PerformanceServerTiming['duration'];
  readonly nazwa: PerformanceServerTiming['name'];
  naJSON: PerformanceServerTiming['toJSON'];
}
interface PerformanceTiming {
  readonly koniecŁączenia: PerformanceTiming['connectEnd'];
  readonly początekŁączenia: PerformanceTiming['connectStart'];
  readonly domKompletny: PerformanceTiming['domComplete'];
  readonly koniecZdarzeniaGotowościDokumentu: PerformanceTiming['domContentLoadedEventEnd'];
  readonly początekZdarzeniaGotowościDokumentu: PerformanceTiming['domContentLoadedEventStart'];
  readonly domInteraktywny: PerformanceTiming['domInteractive'];
  readonly ładowanieDom: PerformanceTiming['domLoading'];
  readonly koniecWyszukiwaniaDomeny: PerformanceTiming['domainLookupEnd'];
  readonly początekWyszukiwaniaDomeny: PerformanceTiming['domainLookupStart'];
  readonly początekPobierania: PerformanceTiming['fetchStart'];
  readonly koniecZdarzeniaZaładowania: PerformanceTiming['loadEventEnd'];
  readonly początekZdarzeniaZaładowania: PerformanceTiming['loadEventStart'];
  readonly początekNawigacji: PerformanceTiming['navigationStart'];
  readonly koniecPrzekierowania: PerformanceTiming['redirectEnd'];
  readonly początekPrzekierowania: PerformanceTiming['redirectStart'];
  readonly początekŻądania: PerformanceTiming['requestStart'];
  readonly koniecOdpowiedzi: PerformanceTiming['responseEnd'];
  readonly początekOdpowiedzi: PerformanceTiming['responseStart'];
  readonly początekBezpiecznegoPołączenia: PerformanceTiming['secureConnectionStart'];
  readonly koniecZdarzeniaOpuszczenia: PerformanceTiming['unloadEventEnd'];
  readonly początekZdarzeniaOpuszczenia: PerformanceTiming['unloadEventStart'];
  naJSON: PerformanceTiming['toJSON'];
}
interface PermissionStatus {
  readonly nazwa: PermissionStatus['name'];
  przyZmianie: PermissionStatus['onchange'];
  readonly stan: PermissionStatus['state'];
}
interface Permissions {
  // @tłumaczy query
  odpytaj(permissionDesc: (PermissionDescriptor | polskie.We_PermissionDescriptor)): Promise<PermissionStatus>;
}
interface PictureInPictureEvent {
  readonly oknoObrazuWObrazie: PictureInPictureEvent['pictureInPictureWindow'];
}
interface PictureInPictureWindow {
  readonly wysokośćWłasna: PictureInPictureWindow['height'];
  przyZmianieRozmiaru: PictureInPictureWindow['onresize'];
  readonly szerokośćWłasna: PictureInPictureWindow['width'];
}
interface Plugin {
  readonly opis: Plugin['description'];
  readonly nazwaPliku: Plugin['filename'];
  readonly rozmiar: Plugin['length'];
  readonly nazwa: Plugin['name'];
  elementNaPozycji: Plugin['item'];
  nazwanyElement: Plugin['namedItem'];
}
interface PluginArray {
  readonly rozmiar: PluginArray['length'];
  elementNaPozycji: PluginArray['item'];
  nazwanyElement: PluginArray['namedItem'];
  odśwież: PluginArray['refresh'];
}
interface PointerEvent {
  readonly kątWzniesienia: PointerEvent['altitudeAngle'];
  readonly kątAzymutu: PointerEvent['azimuthAngle'];
  readonly wysokośćWłasna: PointerEvent['height'];
  readonly czyGłówny: PointerEvent['isPrimary'];
  readonly idWskaźnika: PointerEvent['pointerId'];
  readonly typWskaźnika: PointerEvent['pointerType'];
  readonly nacisk: PointerEvent['pressure'];
  readonly naciskStyczny: PointerEvent['tangentialPressure'];
  readonly nachylenieX: PointerEvent['tiltX'];
  readonly nachylenieY: PointerEvent['tiltY'];
  readonly skręcenie: PointerEvent['twist'];
  readonly szerokośćWłasna: PointerEvent['width'];
  pobierzScaloneZdarzenia: PointerEvent['getCoalescedEvents'];
  pobierzPrzewidywaneZdarzenia: PointerEvent['getPredictedEvents'];
}
interface PopStateEvent {
  readonly maWizualnePrzejściePrzeglądarki: PopStateEvent['hasUAVisualTransition'];
  readonly stan: PopStateEvent['state'];
}
interface PopoverInvokerElement {
  akcjaCeluDymka: PopoverInvokerElement['popoverTargetAction'];
  elementCeluDymka: PopoverInvokerElement['popoverTargetElement'];
}
interface ProcessingInstruction {
  readonly dokumentWłaściciela: ProcessingInstruction['ownerDocument'];
  readonly cel: ProcessingInstruction['target'];
}
interface ProgressEvent<T extends EventTarget = EventTarget> {
  readonly długośćObliczalna: ProgressEvent<T>['lengthComputable'];
  readonly załadowany: ProgressEvent<T>['loaded'];
  readonly cel: ProgressEvent<T>['target'];
  readonly łącznie: ProgressEvent<T>['total'];
}
interface PromiseRejectionEvent {
  readonly obietnica: PromiseRejectionEvent['promise'];
  readonly powód: PromiseRejectionEvent['reason'];
}
interface PublicKeyCredential {
  readonly sposóbPrzyłączeniaUwierzytelniacza: PublicKeyCredential['authenticatorAttachment'];
  readonly suroweId: PublicKeyCredential['rawId'];
  readonly odpowiedź: PublicKeyCredential['response'];
  // @tłumaczy getClientExtensionResults
  pobierzWynikiRozszerzeńKlienta(): (AuthenticationExtensionsClientOutputs & polskie.Wy_AuthenticationExtensionsClientOutputs);
  naJSON: PublicKeyCredential['toJSON'];
}
interface PushManager {
  pobierzSubskrypcję: PushManager['getSubscription'];
  // @tłumaczy permissionState
  stanUprawnienia(options?: (PushSubscriptionOptionsInit | polskie.We_PushSubscriptionOptionsInit)): Promise<PermissionState>;
  // @tłumaczy subscribe
  zasubskrybuj(options?: (PushSubscriptionOptionsInit | polskie.We_PushSubscriptionOptionsInit)): Promise<PushSubscription>;
}
interface PushSubscription {
  readonly punktKońcowy: PushSubscription['endpoint'];
  readonly czasWygaśnięcia: PushSubscription['expirationTime'];
  readonly opcje: PushSubscription['options'];
  pobierzKlucz: PushSubscription['getKey'];
  naJSON: PushSubscription['toJSON'];
  anulujSubskrypcję: PushSubscription['unsubscribe'];
}
interface PushSubscriptionOptions {
  readonly kluczSerweraAplikacji: PushSubscriptionOptions['applicationServerKey'];
  readonly tylkoWidoczneDlaUżytkownika: PushSubscriptionOptions['userVisibleOnly'];
}
interface RTCCertificate {
  readonly wygasa: RTCCertificate['expires'];
  // @tłumaczy getFingerprints
  pobierzOdciskiPalców(): (RTCDtlsFingerprint & polskie.Wy_RTCDtlsFingerprint)[];
}
interface RTCDTMFSender {
  readonly możeWstawićDTMF: RTCDTMFSender['canInsertDTMF'];
  przyZmianieTonu: RTCDTMFSender['ontonechange'];
  readonly buforTonów: RTCDTMFSender['toneBuffer'];
  wstawDTMF: RTCDTMFSender['insertDTMF'];
}
interface RTCDTMFToneChangeEvent {
  readonly ton: RTCDTMFToneChangeEvent['tone'];
}
interface RTCDataChannel {
  typBinarny: RTCDataChannel['binaryType'];
  readonly ilośćZbuforowanychDanych: RTCDataChannel['bufferedAmount'];
  prógNiskiejIlościWBuforze: RTCDataChannel['bufferedAmountLowThreshold'];
  readonly etykieta: RTCDataChannel['label'];
  readonly maksCzasŻyciaPakietu: RTCDataChannel['maxPacketLifeTime'];
  readonly maksLiczbaRetransmisji: RTCDataChannel['maxRetransmits'];
  readonly wynegocjowany: RTCDataChannel['negotiated'];
  przyNiskiejIlościWBuforze: RTCDataChannel['onbufferedamountlow'];
  przyZamknięciu: RTCDataChannel['onclose'];
  przyZamykaniu: RTCDataChannel['onclosing'];
  przyBłędzie: RTCDataChannel['onerror'];
  przyWiadomości: RTCDataChannel['onmessage'];
  przyOtwarciu: RTCDataChannel['onopen'];
  readonly uporządkowany: RTCDataChannel['ordered'];
  readonly protokół: RTCDataChannel['protocol'];
  readonly stanGotowości: RTCDataChannel['readyState'];
  zamknij: RTCDataChannel['close'];
  nadaj: RTCDataChannel['send'];
}
interface RTCDataChannelEvent {
  readonly kanał: RTCDataChannelEvent['channel'];
}
interface RTCDtlsTransport {
  readonly transportICE: RTCDtlsTransport['iceTransport'];
  przyBłędzie: RTCDtlsTransport['onerror'];
  przyZmianieStanu: RTCDtlsTransport['onstatechange'];
  readonly stan: RTCDtlsTransport['state'];
  pobierzZdalneCertyfikaty: RTCDtlsTransport['getRemoteCertificates'];
}
interface RTCEncodedAudioFrame {
  zawartośćDanych: RTCEncodedAudioFrame['data'];
  readonly sygnaturaCzasowa: RTCEncodedAudioFrame['timestamp'];
  // @tłumaczy getMetadata
  pobierzMetadane(): (RTCEncodedAudioFrameMetadata & polskie.Wy_RTCEncodedAudioFrameMetadata);
}
interface RTCEncodedVideoFrame {
  zawartośćDanych: RTCEncodedVideoFrame['data'];
  readonly sygnaturaCzasowa: RTCEncodedVideoFrame['timestamp'];
  readonly rodzajZdarzenia: RTCEncodedVideoFrame['type'];
  // @tłumaczy getMetadata
  pobierzMetadane(): (RTCEncodedVideoFrameMetadata & polskie.Wy_RTCEncodedVideoFrameMetadata);
}
interface RTCError {
  readonly szczegółBłędu: RTCError['errorDetail'];
  readonly odebranyAlert: RTCError['receivedAlert'];
  readonly kodPrzyczynySCTP: RTCError['sctpCauseCode'];
  readonly numerLiniiSDP: RTCError['sdpLineNumber'];
  readonly wysłanyAlert: RTCError['sentAlert'];
}
interface RTCErrorEvent {
  readonly błąd: RTCErrorEvent['error'];
}
interface RTCIceCandidate {
  readonly adresKontaktowy: RTCIceCandidate['address'];
  readonly kandydat: RTCIceCandidate['candidate'];
  readonly składnik: RTCIceCandidate['component'];
  readonly podstawaKandydata: RTCIceCandidate['foundation'];
  readonly priorytet: RTCIceCandidate['priority'];
  readonly protokół: RTCIceCandidate['protocol'];
  readonly powiązanyAdres: RTCIceCandidate['relatedAddress'];
  readonly powiązanyPort: RTCIceCandidate['relatedPort'];
  readonly indeksLiniiMediówSDP: RTCIceCandidate['sdpMLineIndex'];
  readonly identyfikatorMediówSDP: RTCIceCandidate['sdpMid'];
  readonly typTCP: RTCIceCandidate['tcpType'];
  readonly rodzajZdarzenia: RTCIceCandidate['type'];
  readonly fragmentNazwyUżytkownika: RTCIceCandidate['usernameFragment'];
  // @tłumaczy toJSON
  naJSON(): (RTCIceCandidateInit & polskie.Wy_RTCIceCandidateInit);
}
interface RTCIceTransport {
  readonly stanZbierania: RTCIceTransport['gatheringState'];
  przyZmianieStanuZbierania: RTCIceTransport['ongatheringstatechange'];
  przyZmianieWybranejParyKandydatów: RTCIceTransport['onselectedcandidatepairchange'];
  przyZmianieStanu: RTCIceTransport['onstatechange'];
  readonly stan: RTCIceTransport['state'];
  // @tłumaczy getSelectedCandidatePair
  pobierzWybranąParęKandydatów(): (RTCIceCandidatePair & polskie.Wy_RTCIceCandidatePair) | null;
}
interface RTCPeerConnection {
  readonly obsługujeStopnioweKandydatyICE: RTCPeerConnection['canTrickleIceCandidates'];
  readonly stanPołączenia: RTCPeerConnection['connectionState'];
  readonly bieżącyOpisLokalny: RTCPeerConnection['currentLocalDescription'];
  readonly bieżącyOpisZdalny: RTCPeerConnection['currentRemoteDescription'];
  readonly stanPołączeniaICE: RTCPeerConnection['iceConnectionState'];
  readonly stanZbieraniaICE: RTCPeerConnection['iceGatheringState'];
  readonly opisLokalny: RTCPeerConnection['localDescription'];
  przyZmianieStanuPołączenia: RTCPeerConnection['onconnectionstatechange'];
  przyKanaleDanych: RTCPeerConnection['ondatachannel'];
  przyKandydacieICE: RTCPeerConnection['onicecandidate'];
  przyBłędzieKandydataICE: RTCPeerConnection['onicecandidateerror'];
  przyZmianieStanuPołączeniaICE: RTCPeerConnection['oniceconnectionstatechange'];
  przyZmianieStanuZbieraniaICE: RTCPeerConnection['onicegatheringstatechange'];
  przyPotrzebieNegocjacji: RTCPeerConnection['onnegotiationneeded'];
  przyZmianieStanuSygnalizacji: RTCPeerConnection['onsignalingstatechange'];
  przyŚcieżce: RTCPeerConnection['ontrack'];
  readonly oczekującyOpisLokalny: RTCPeerConnection['pendingLocalDescription'];
  readonly oczekującyOpisZdalny: RTCPeerConnection['pendingRemoteDescription'];
  readonly opisZdalny: RTCPeerConnection['remoteDescription'];
  readonly stanSygnalizacji: RTCPeerConnection['signalingState'];
  // @tłumaczy addIceCandidate
  dodajKandydataICE(candidate?: (RTCIceCandidateInit | polskie.We_RTCIceCandidateInit) | null): Promise<void>;
  dodajKandydataICE(candidate: (RTCIceCandidateInit | polskie.We_RTCIceCandidateInit) | null, successCallback: VoidFunction, failureCallback: RTCPeerConnectionErrorCallback): Promise<void>;
  dodajŚcieżkę: RTCPeerConnection['addTrack'];
  // @tłumaczy addTransceiver
  dodajNadajnikOdbiornik(trackOrKind: MediaStreamTrack | string, init?: (RTCRtpTransceiverInit | polskie.We_RTCRtpTransceiverInit)): RTCRtpTransceiver;
  zamknij: RTCPeerConnection['close'];
  // @tłumaczy createAnswer
  utwórzOdpowiedźSDP(options?: (RTCAnswerOptions | polskie.We_RTCAnswerOptions)): Promise<(RTCSessionDescriptionInit & polskie.Wy_RTCSessionDescriptionInit)>;
  utwórzOdpowiedźSDP(successCallback: RTCSessionDescriptionCallback, failureCallback: RTCPeerConnectionErrorCallback): Promise<void>;
  // @tłumaczy createDataChannel
  utwórzKanałDanych(label: string, dataChannelDict?: (RTCDataChannelInit | polskie.We_RTCDataChannelInit)): RTCDataChannel;
  // @tłumaczy createOffer
  utwórzOfertę(options?: (RTCOfferOptions | polskie.We_RTCOfferOptions)): Promise<(RTCSessionDescriptionInit & polskie.Wy_RTCSessionDescriptionInit)>;
  utwórzOfertę(successCallback: RTCSessionDescriptionCallback, failureCallback: RTCPeerConnectionErrorCallback, options?: (RTCOfferOptions | polskie.We_RTCOfferOptions)): Promise<void>;
  // @tłumaczy getConfiguration
  pobierzKonfigurację(): (RTCConfiguration & polskie.Wy_RTCConfiguration);
  pobierzOdbiorniki: RTCPeerConnection['getReceivers'];
  pobierzNadajniki: RTCPeerConnection['getSenders'];
  pobierzStatystyki: RTCPeerConnection['getStats'];
  pobierzNadajnikiOdbiorniki: RTCPeerConnection['getTransceivers'];
  usuńŚcieżkę: RTCPeerConnection['removeTrack'];
  uruchomPonownieICE: RTCPeerConnection['restartIce'];
  // @tłumaczy setConfiguration
  ustawKonfigurację(configuration?: (RTCConfiguration | polskie.We_RTCConfiguration)): void;
  // @tłumaczy setLocalDescription
  ustawOpisLokalny(description?: (RTCLocalSessionDescriptionInit | polskie.We_RTCLocalSessionDescriptionInit)): Promise<void>;
  ustawOpisLokalny(description: (RTCLocalSessionDescriptionInit | polskie.We_RTCLocalSessionDescriptionInit), successCallback: VoidFunction, failureCallback: RTCPeerConnectionErrorCallback): Promise<void>;
  // @tłumaczy setRemoteDescription
  ustawOpisZdalny(description: (RTCSessionDescriptionInit | polskie.We_RTCSessionDescriptionInit)): Promise<void>;
  ustawOpisZdalny(description: (RTCSessionDescriptionInit | polskie.We_RTCSessionDescriptionInit), successCallback: VoidFunction, failureCallback: RTCPeerConnectionErrorCallback): Promise<void>;
}
interface RTCPeerConnectionIceErrorEvent {
  readonly adresKontaktowy: RTCPeerConnectionIceErrorEvent['address'];
  readonly kodBłędu: RTCPeerConnectionIceErrorEvent['errorCode'];
  readonly tekstBłędu: RTCPeerConnectionIceErrorEvent['errorText'];
}
interface RTCPeerConnectionIceEvent {
  readonly kandydat: RTCPeerConnectionIceEvent['candidate'];
}
interface RTCRtpReceiver {
  docelowaWartośćBuforaFluktuacji: RTCRtpReceiver['jitterBufferTarget'];
  readonly ścieżkaMediów: RTCRtpReceiver['track'];
  przekształcenie: RTCRtpReceiver['transform'];
  // @tłumaczy getContributingSources
  pobierzŹródłaSkładowe(): (RTCRtpContributingSource & polskie.Wy_RTCRtpContributingSource)[];
  // @tłumaczy getParameters
  pobierzParametry(): (RTCRtpReceiveParameters & polskie.Wy_RTCRtpReceiveParameters);
  pobierzStatystyki: RTCRtpReceiver['getStats'];
  // @tłumaczy getSynchronizationSources
  pobierzŹródłaSynchronizacji(): (RTCRtpSynchronizationSource & polskie.Wy_RTCRtpSynchronizationSource)[];
}
interface RTCRtpSender {
  readonly ścieżkaMediów: RTCRtpSender['track'];
  przekształcenie: RTCRtpSender['transform'];
  // @tłumaczy getParameters
  pobierzParametry(): (RTCRtpSendParameters & polskie.Wy_RTCRtpSendParameters);
  pobierzStatystyki: RTCRtpSender['getStats'];
  zastąpŚcieżkę: RTCRtpSender['replaceTrack'];
  // @tłumaczy setParameters
  ustawParametry(parameters: (RTCRtpSendParameters | polskie.We_RTCRtpSendParameters), setParameterOptions?: RTCSetParameterOptions): Promise<void>;
  ustawStrumienie: RTCRtpSender['setStreams'];
}
interface RTCRtpTransceiver {
  readonly bieżącyKierunek: RTCRtpTransceiver['currentDirection'];
  kierunek: RTCRtpTransceiver['direction'];
  readonly identyfikatorŚcieżkiSDP: RTCRtpTransceiver['mid'];
  readonly odbiornik: RTCRtpTransceiver['receiver'];
  readonly nadajnik: RTCRtpTransceiver['sender'];
  // @tłumaczy setCodecPreferences
  ustawPreferencjeKodeków(codecs: (RTCRtpCodec | polskie.We_RTCRtpCodec)[]): void;
  ustawPreferencjeKodeków(codecs: Iterable<(RTCRtpCodec | polskie.We_RTCRtpCodec)>): void;
  zatrzymaj: RTCRtpTransceiver['stop'];
}
interface RTCSctpTransport {
  readonly maksKanały: RTCSctpTransport['maxChannels'];
  readonly maksRozmiarWiadomości: RTCSctpTransport['maxMessageSize'];
  przyZmianieStanu: RTCSctpTransport['onstatechange'];
  readonly stan: RTCSctpTransport['state'];
}
interface RTCSessionDescription {
  readonly rodzajZdarzenia: RTCSessionDescription['type'];
  // @tłumaczy toJSON
  naJSON(): (RTCSessionDescriptionInit & polskie.Wy_RTCSessionDescriptionInit);
}
interface RTCStatsReport {
  dlaKażdego: RTCStatsReport['forEach'];
}
interface RTCTrackEvent {
  readonly odbiornik: RTCTrackEvent['receiver'];
  readonly strumienie: RTCTrackEvent['streams'];
  readonly ścieżkaMediów: RTCTrackEvent['track'];
  readonly nadajnikOdbiornik: RTCTrackEvent['transceiver'];
}
interface RadioNodeList {
  wartość: RadioNodeList['value'];
}
interface Range {
  readonly kontenerWspólnegoPrzodka: Range['commonAncestorContainer'];
  sklonujZawartość: Range['cloneContents'];
  sklonujZakres: Range['cloneRange'];
  zwiń: Range['collapse'];
  porównajPunktyGraniczne: Range['compareBoundaryPoints'];
  porównajPunkt: Range['comparePoint'];
  utwórzFragmentKontekstowy: Range['createContextualFragment'];
  skasujZawartość: Range['deleteContents'];
  odłącz: Range['detach'];
  wyodrębnijZawartość: Range['extractContents'];
  prostokąt: Range['getBoundingClientRect'];
  pobierzProstokątyKlienta: Range['getClientRects'];
  wstawWęzeł: Range['insertNode'];
  przecinaWęzeł: Range['intersectsNode'];
  czyPunktWZakresie: Range['isPointInRange'];
  zaznaczWęzeł: Range['selectNode'];
  zaznaczZawartośćWęzła: Range['selectNodeContents'];
  ustawKoniec: Range['setEnd'];
  ustawKoniecPo: Range['setEndAfter'];
  ustawKoniecPrzed: Range['setEndBefore'];
  ustawPoczątek: Range['setStart'];
  ustawPoczątekPo: Range['setStartAfter'];
  ustawPoczątekPrzed: Range['setStartBefore'];
  otoczZawartość: Range['surroundContents'];
  naCiąg: Range['toString'];
  readonly POCZĄTEK_DO_POCZĄTKU: Range['START_TO_START'];
  readonly POCZĄTEK_DO_KOŃCA: Range['START_TO_END'];
  readonly KONIEC_DO_KOŃCA: Range['END_TO_END'];
  readonly KONIEC_DO_POCZĄTKU: Range['END_TO_START'];
}
interface ReadableByteStreamController {
  readonly żądanieBYOB: ReadableByteStreamController['byobRequest'];
  readonly pożądanyRozmiar: ReadableByteStreamController['desiredSize'];
  zamknij: ReadableByteStreamController['close'];
  dodajDoKolejki: ReadableByteStreamController['enqueue'];
  błąd: ReadableByteStreamController['error'];
}
interface ReadableStream<R = any> {
  readonly zajęty: ReadableStream<R>['locked'];
  anuluj: ReadableStream<R>['cancel'];
  // @tłumaczy getReader
  pobierzCzytnik(options: { mode: "byob" }): ReadableStreamBYOBReader;
  pobierzCzytnik(): ReadableStreamDefaultReader<R>;
  pobierzCzytnik(options?: (ReadableStreamGetReaderOptions | polskie.We_ReadableStreamGetReaderOptions)): ReadableStreamReader<R>;
  // @tłumaczy pipeThrough
  przepuśćPrzez<T>(transform: (ReadableWritablePair<T, R> | polskie.We_ReadableWritablePair<T, R>), options?: (StreamPipeOptions | polskie.We_StreamPipeOptions)): ReadableStream<T>;
  // @tłumaczy pipeTo
  skierujDo(destination: WritableStream<R>, options?: (StreamPipeOptions | polskie.We_StreamPipeOptions)): Promise<void>;
  rozdwój: ReadableStream<R>['tee'];
  // @tłumaczy values
  wartości(options?: (ReadableStreamIteratorOptions | polskie.We_ReadableStreamIteratorOptions)): ReadableStreamAsyncIterator<R>;
}
interface ReadableStreamBYOBReader {
  // @tłumaczy read
  odczytaj<T extends ArrayBufferView>(view: T): Promise<ZPolami<ReadableStreamReadResult<T>, { gotowe: 'done'; wartość: 'value' }>>;
  oddajBlokadę: ReadableStreamBYOBReader['releaseLock'];
}
interface ReadableStreamBYOBRequest {
  readonly widok: ReadableStreamBYOBRequest['view'];
  odpowiedz: ReadableStreamBYOBRequest['respond'];
  odpowiedzNowymWidokiem: ReadableStreamBYOBRequest['respondWithNewView'];
}
interface ReadableStreamDefaultController<R = any> {
  readonly pożądanyRozmiar: ReadableStreamDefaultController<R>['desiredSize'];
  zamknij: ReadableStreamDefaultController<R>['close'];
  dodajDoKolejki: ReadableStreamDefaultController<R>['enqueue'];
  błąd: ReadableStreamDefaultController<R>['error'];
}
interface ReadableStreamDefaultReader<R = any> {
  // @tłumaczy read
  odczytaj(): Promise<ZPolami<ReadableStreamReadResult<R>, { gotowe: 'done'; wartość: 'value' }>>;
  oddajBlokadę: ReadableStreamDefaultReader<R>['releaseLock'];
}
interface ReadableStreamGenericReader {
  readonly zamknięty: ReadableStreamGenericReader['closed'];
  anuluj: ReadableStreamGenericReader['cancel'];
}
interface RemotePlayback {
  przyPołączeniu: RemotePlayback['onconnect'];
  przyŁączeniu: RemotePlayback['onconnecting'];
  przyRozłączeniu: RemotePlayback['ondisconnect'];
  readonly stan: RemotePlayback['state'];
  anulujŚledzenieDostępności: RemotePlayback['cancelWatchAvailability'];
  zapytaj: RemotePlayback['prompt'];
  śledźDostępność: RemotePlayback['watchAvailability'];
}
interface Report {
  readonly treść: Report['body'];
  readonly rodzajZdarzenia: Report['type'];
  naJSON: Report['toJSON'];
}
interface ReportBody {
  naJSON: ReportBody['toJSON'];
}
interface ReportingObserver {
  rozłącz: ReportingObserver['disconnect'];
  obserwuj: ReportingObserver['observe'];
  pobierzZaległeRekordy: ReportingObserver['takeRecords'];
}
interface Request {
  readonly pamięćPodręczna: Request['cache'];
  readonly daneUwierzytelniające: Request['credentials'];
  readonly miejsceDocelowe: Request['destination'];
  readonly nagłówki: Request['headers'];
  readonly integralność: Request['integrity'];
  readonly podtrzymajPołączenie: Request['keepalive'];
  readonly metoda: Request['method'];
  readonly tryb: Request['mode'];
  readonly przekierowanie: Request['redirect'];
  readonly stronaOdsyłająca: Request['referrer'];
  readonly politykaOdsyłacza: Request['referrerPolicy'];
  readonly sygnał: Request['signal'];
  klonuj: Request['clone'];
}
interface ResizeObserver {
  rozłącz: ResizeObserver['disconnect'];
  // @tłumaczy observe
  obserwuj(target: Element, options?: (ResizeObserverOptions | polskie.We_ResizeObserverOptions)): void;
  przestańObserwować: ResizeObserver['unobserve'];
}
interface ResizeObserverEntry {
  readonly rozmiarRamkiZObramowaniem: ResizeObserverEntry['borderBoxSize'];
  readonly rozmiarRamkiZawartości: ResizeObserverEntry['contentBoxSize'];
  readonly prostokątZawartości: ResizeObserverEntry['contentRect'];
  readonly rozmiarZawartościWPikselachUrządzenia: ResizeObserverEntry['devicePixelContentBoxSize'];
  readonly cel: ResizeObserverEntry['target'];
}
interface ResizeObserverSize {
  readonly rozmiarBloku: ResizeObserverSize['blockSize'];
  readonly rozmiarWiersza: ResizeObserverSize['inlineSize'];
}
interface Response {
  readonly nagłówki: Response['headers'];
  readonly czyPrzekierowana: Response['redirected'];
  readonly tekstStatusu: Response['statusText'];
  readonly rodzajZdarzenia: Response['type'];
  klonuj: Response['clone'];
}
interface SVGAElement {
  relacja: SVGAElement['rel'];
  listaRelacji: SVGAElement['relList'];
  readonly cel: SVGAElement['target'];
}
interface SVGAngle {
  readonly typJednostki: SVGAngle['unitType'];
  wartość: SVGAngle['value'];
  wartośćJakoCiąg: SVGAngle['valueAsString'];
  wartośćWPodanychJednostkach: SVGAngle['valueInSpecifiedUnits'];
  przeliczNaPodaneJednostki: SVGAngle['convertToSpecifiedUnits'];
  nowaWartośćWPodanychJednostkach: SVGAngle['newValueSpecifiedUnits'];
  readonly SVG_TYP_KĄTA_NIEZNANY: SVGAngle['SVG_ANGLETYPE_UNKNOWN'];
  readonly SVG_TYP_KĄTA_NIEOKREŚLONY: SVGAngle['SVG_ANGLETYPE_UNSPECIFIED'];
  readonly SVG_TYP_KĄTA_STOPNIE: SVGAngle['SVG_ANGLETYPE_DEG'];
  readonly SVG_TYP_KĄTA_RADIANY: SVGAngle['SVG_ANGLETYPE_RAD'];
  readonly SVG_TYP_KĄTA_GRADY: SVGAngle['SVG_ANGLETYPE_GRAD'];
}
interface SVGAnimatedAngle {
  readonly wartośćAnimowana: SVGAnimatedAngle['animVal'];
  readonly wartośćBazowa: SVGAnimatedAngle['baseVal'];
}
interface SVGAnimatedBoolean {
  readonly wartośćAnimowana: SVGAnimatedBoolean['animVal'];
  wartośćBazowa: SVGAnimatedBoolean['baseVal'];
}
interface SVGAnimatedEnumeration {
  readonly wartośćAnimowana: SVGAnimatedEnumeration['animVal'];
  wartośćBazowa: SVGAnimatedEnumeration['baseVal'];
}
interface SVGAnimatedInteger {
  readonly wartośćAnimowana: SVGAnimatedInteger['animVal'];
  wartośćBazowa: SVGAnimatedInteger['baseVal'];
}
interface SVGAnimatedLength {
  readonly wartośćAnimowana: SVGAnimatedLength['animVal'];
  readonly wartośćBazowa: SVGAnimatedLength['baseVal'];
}
interface SVGAnimatedLengthList {
  readonly wartośćAnimowana: SVGAnimatedLengthList['animVal'];
  readonly wartośćBazowa: SVGAnimatedLengthList['baseVal'];
}
interface SVGAnimatedNumber {
  readonly wartośćAnimowana: SVGAnimatedNumber['animVal'];
  wartośćBazowa: SVGAnimatedNumber['baseVal'];
}
interface SVGAnimatedNumberList {
  readonly wartośćAnimowana: SVGAnimatedNumberList['animVal'];
  readonly wartośćBazowa: SVGAnimatedNumberList['baseVal'];
}
interface SVGAnimatedPoints {
  readonly animowanePunkty: SVGAnimatedPoints['animatedPoints'];
  readonly punkty: SVGAnimatedPoints['points'];
}
interface SVGAnimatedPreserveAspectRatio {
  readonly wartośćAnimowana: SVGAnimatedPreserveAspectRatio['animVal'];
  readonly wartośćBazowa: SVGAnimatedPreserveAspectRatio['baseVal'];
}
interface SVGAnimatedRect {
  readonly wartośćAnimowana: SVGAnimatedRect['animVal'];
  readonly wartośćBazowa: SVGAnimatedRect['baseVal'];
}
interface SVGAnimatedString {
  readonly wartośćAnimowana: SVGAnimatedString['animVal'];
  wartośćBazowa: SVGAnimatedString['baseVal'];
}
interface SVGAnimatedTransformList {
  readonly wartośćAnimowana: SVGAnimatedTransformList['animVal'];
  readonly wartośćBazowa: SVGAnimatedTransformList['baseVal'];
}
interface SVGAnimationElement {
  readonly elementDocelowy: SVGAnimationElement['targetElement'];
  rozpocznijElement: SVGAnimationElement['beginElement'];
  rozpocznijElementPo: SVGAnimationElement['beginElementAt'];
  zakończElement: SVGAnimationElement['endElement'];
  zakończElementPo: SVGAnimationElement['endElementAt'];
  pobierzBieżącyCzas: SVGAnimationElement['getCurrentTime'];
  pobierzProstyCzasTrwania: SVGAnimationElement['getSimpleDuration'];
  pobierzCzasRozpoczęcia: SVGAnimationElement['getStartTime'];
}
interface SVGClipPathElement {
  readonly jednostkiŚcieżkiPrzycinania: SVGClipPathElement['clipPathUnits'];
  readonly przekształcenie: SVGClipPathElement['transform'];
}
interface SVGComponentTransferFunctionElement {
  readonly amplituda: SVGComponentTransferFunctionElement['amplitude'];
  readonly wykładnik: SVGComponentTransferFunctionElement['exponent'];
  readonly wyrazWolny: SVGComponentTransferFunctionElement['intercept'];
  readonly przesunięcie: SVGComponentTransferFunctionElement['offset'];
  readonly nachylenie: SVGComponentTransferFunctionElement['slope'];
  readonly wartościTabeli: SVGComponentTransferFunctionElement['tableValues'];
  readonly rodzajZdarzenia: SVGComponentTransferFunctionElement['type'];
  readonly SVG_FECOMPONENTTRANSFER_TYP_NIEZNANY: SVGComponentTransferFunctionElement['SVG_FECOMPONENTTRANSFER_TYPE_UNKNOWN'];
  readonly SVG_FECOMPONENTTRANSFER_TYP_TOŻSAMOŚĆ: SVGComponentTransferFunctionElement['SVG_FECOMPONENTTRANSFER_TYPE_IDENTITY'];
  readonly SVG_FECOMPONENTTRANSFER_TYP_TABELA: SVGComponentTransferFunctionElement['SVG_FECOMPONENTTRANSFER_TYPE_TABLE'];
  readonly SVG_FECOMPONENTTRANSFER_TYP_DYSKRETNY: SVGComponentTransferFunctionElement['SVG_FECOMPONENTTRANSFER_TYPE_DISCRETE'];
  readonly SVG_FECOMPONENTTRANSFER_TYP_LINIOWY: SVGComponentTransferFunctionElement['SVG_FECOMPONENTTRANSFER_TYPE_LINEAR'];
  readonly SVG_FECOMPONENTTRANSFER_TYP_GAMMA: SVGComponentTransferFunctionElement['SVG_FECOMPONENTTRANSFER_TYPE_GAMMA'];
}
interface SVGElement {
  readonly nazwaKlasy: SVGElement['className'];
  readonly elementSVGWłaściciel: SVGElement['ownerSVGElement'];
  readonly elementObszaruWidoku: SVGElement['viewportElement'];
}
interface SVGFEBlendElement {
  readonly wejście1: SVGFEBlendElement['in1'];
  readonly wejście2: SVGFEBlendElement['in2'];
  readonly tryb: SVGFEBlendElement['mode'];
  readonly SVG_FEBLEND_TRYB_NIEZNANY: SVGFEBlendElement['SVG_FEBLEND_MODE_UNKNOWN'];
  readonly SVG_FEBLEND_TRYB_ZWYKŁY: SVGFEBlendElement['SVG_FEBLEND_MODE_NORMAL'];
  readonly SVG_FEBLEND_TRYB_MNOŻENIE: SVGFEBlendElement['SVG_FEBLEND_MODE_MULTIPLY'];
  readonly SVG_FEBLEND_TRYB_MNOŻENIE_ODWROTNOŚCI: SVGFEBlendElement['SVG_FEBLEND_MODE_SCREEN'];
  readonly SVG_FEBLEND_TRYB_PRZYCIEMNIANIE: SVGFEBlendElement['SVG_FEBLEND_MODE_DARKEN'];
  readonly SVG_FEBLEND_TRYB_ROZJAŚNIANIE: SVGFEBlendElement['SVG_FEBLEND_MODE_LIGHTEN'];
  readonly SVG_FEBLEND_TRYB_NAKŁADKA: SVGFEBlendElement['SVG_FEBLEND_MODE_OVERLAY'];
  readonly SVG_FEBLEND_TRYB_ROZJAŚNIANIE_KOLORU: SVGFEBlendElement['SVG_FEBLEND_MODE_COLOR_DODGE'];
  readonly SVG_FEBLEND_TRYB_WYPALANIE_KOLORU: SVGFEBlendElement['SVG_FEBLEND_MODE_COLOR_BURN'];
  readonly SVG_FEBLEND_TRYB_OSTRE_ŚWIATŁO: SVGFEBlendElement['SVG_FEBLEND_MODE_HARD_LIGHT'];
  readonly SVG_FEBLEND_TRYB_ŁAGODNE_ŚWIATŁO: SVGFEBlendElement['SVG_FEBLEND_MODE_SOFT_LIGHT'];
  readonly SVG_FEBLEND_TRYB_RÓŻNICA: SVGFEBlendElement['SVG_FEBLEND_MODE_DIFFERENCE'];
  readonly SVG_FEBLEND_TRYB_WYKLUCZENIE: SVGFEBlendElement['SVG_FEBLEND_MODE_EXCLUSION'];
  readonly SVG_FEBLEND_TRYB_BARWA: SVGFEBlendElement['SVG_FEBLEND_MODE_HUE'];
  readonly SVG_FEBLEND_TRYB_NASYCENIE: SVGFEBlendElement['SVG_FEBLEND_MODE_SATURATION'];
  readonly SVG_FEBLEND_TRYB_KOLOR: SVGFEBlendElement['SVG_FEBLEND_MODE_COLOR'];
  readonly SVG_FEBLEND_TRYB_JASNOŚĆ: SVGFEBlendElement['SVG_FEBLEND_MODE_LUMINOSITY'];
}
interface SVGFEColorMatrixElement {
  readonly wejście1: SVGFEColorMatrixElement['in1'];
  readonly rodzajZdarzenia: SVGFEColorMatrixElement['type'];
  readonly wartości: SVGFEColorMatrixElement['values'];
  readonly SVG_FECOLORMATRIX_TYP_NIEZNANY: SVGFEColorMatrixElement['SVG_FECOLORMATRIX_TYPE_UNKNOWN'];
  readonly SVG_FECOLORMATRIX_TYP_MACIERZ: SVGFEColorMatrixElement['SVG_FECOLORMATRIX_TYPE_MATRIX'];
  readonly SVG_FECOLORMATRIX_TYP_NASYCENIE: SVGFEColorMatrixElement['SVG_FECOLORMATRIX_TYPE_SATURATE'];
  readonly SVG_FECOLORMATRIX_TYP_OBRÓT_BARWY: SVGFEColorMatrixElement['SVG_FECOLORMATRIX_TYPE_HUEROTATE'];
  readonly SVG_FECOLORMATRIX_TYP_LUMINANCJA_NA_ALFĘ: SVGFEColorMatrixElement['SVG_FECOLORMATRIX_TYPE_LUMINANCETOALPHA'];
}
interface SVGFEComponentTransferElement {
  readonly wejście1: SVGFEComponentTransferElement['in1'];
}
interface SVGFECompositeElement {
  readonly wejście1: SVGFECompositeElement['in1'];
  readonly wejście2: SVGFECompositeElement['in2'];
  readonly SVG_FECOMPOSITE_OPERATOR_NIEZNANY: SVGFECompositeElement['SVG_FECOMPOSITE_OPERATOR_UNKNOWN'];
  readonly SVG_FECOMPOSITE_OPERATOR_NAD: SVGFECompositeElement['SVG_FECOMPOSITE_OPERATOR_OVER'];
  readonly SVG_FECOMPOSITE_OPERATOR_WEWNĄTRZ: SVGFECompositeElement['SVG_FECOMPOSITE_OPERATOR_IN'];
  readonly SVG_FECOMPOSITE_OPERATOR_NA_ZEWNĄTRZ: SVGFECompositeElement['SVG_FECOMPOSITE_OPERATOR_OUT'];
  readonly SVG_FECOMPOSITE_OPERATOR_NA_WIERZCHU: SVGFECompositeElement['SVG_FECOMPOSITE_OPERATOR_ATOP'];
  readonly SVG_FECOMPOSITE_OPERATOR_ARYTMETYCZNY: SVGFECompositeElement['SVG_FECOMPOSITE_OPERATOR_ARITHMETIC'];
}
interface SVGFEConvolveMatrixElement {
  readonly przesunięcieStałe: SVGFEConvolveMatrixElement['bias'];
  readonly dzielnik: SVGFEConvolveMatrixElement['divisor'];
  readonly trybKrawędzi: SVGFEConvolveMatrixElement['edgeMode'];
  readonly wejście1: SVGFEConvolveMatrixElement['in1'];
  readonly macierzJądra: SVGFEConvolveMatrixElement['kernelMatrix'];
  readonly długośćJednostkiJądraX: SVGFEConvolveMatrixElement['kernelUnitLengthX'];
  readonly długośćJednostkiJądraY: SVGFEConvolveMatrixElement['kernelUnitLengthY'];
  readonly rządX: SVGFEConvolveMatrixElement['orderX'];
  readonly rządY: SVGFEConvolveMatrixElement['orderY'];
  readonly zachowajAlfę: SVGFEConvolveMatrixElement['preserveAlpha'];
  readonly celX: SVGFEConvolveMatrixElement['targetX'];
  readonly celY: SVGFEConvolveMatrixElement['targetY'];
  readonly SVG_TRYB_KRAWĘDZI_NIEZNANY: SVGFEConvolveMatrixElement['SVG_EDGEMODE_UNKNOWN'];
  readonly SVG_TRYB_KRAWĘDZI_POWIELANIE: SVGFEConvolveMatrixElement['SVG_EDGEMODE_DUPLICATE'];
  readonly SVG_TRYB_KRAWĘDZI_ZAWIJANIE: SVGFEConvolveMatrixElement['SVG_EDGEMODE_WRAP'];
  readonly SVG_TRYB_KRAWĘDZI_BRAK: SVGFEConvolveMatrixElement['SVG_EDGEMODE_NONE'];
}
interface SVGFEDiffuseLightingElement {
  readonly stałaRozproszenia: SVGFEDiffuseLightingElement['diffuseConstant'];
  readonly wejście1: SVGFEDiffuseLightingElement['in1'];
  readonly długośćJednostkiJądraX: SVGFEDiffuseLightingElement['kernelUnitLengthX'];
  readonly długośćJednostkiJądraY: SVGFEDiffuseLightingElement['kernelUnitLengthY'];
  readonly skalaPowierzchni: SVGFEDiffuseLightingElement['surfaceScale'];
}
interface SVGFEDisplacementMapElement {
  readonly wejście1: SVGFEDisplacementMapElement['in1'];
  readonly wejście2: SVGFEDisplacementMapElement['in2'];
  readonly skala: SVGFEDisplacementMapElement['scale'];
  readonly selektorKanałuX: SVGFEDisplacementMapElement['xChannelSelector'];
  readonly selektorKanałuY: SVGFEDisplacementMapElement['yChannelSelector'];
  readonly SVG_KANAŁ_NIEZNANY: SVGFEDisplacementMapElement['SVG_CHANNEL_UNKNOWN'];
  readonly SVG_KANAŁ_R: SVGFEDisplacementMapElement['SVG_CHANNEL_R'];
  readonly SVG_KANAŁ_G: SVGFEDisplacementMapElement['SVG_CHANNEL_G'];
  readonly SVG_KANAŁ_B: SVGFEDisplacementMapElement['SVG_CHANNEL_B'];
  readonly SVG_KANAŁ_A: SVGFEDisplacementMapElement['SVG_CHANNEL_A'];
}
interface SVGFEDistantLightElement {
  readonly azymut: SVGFEDistantLightElement['azimuth'];
  readonly kątElewacji: SVGFEDistantLightElement['elevation'];
}
interface SVGFEDropShadowElement {
  readonly wejście1: SVGFEDropShadowElement['in1'];
  readonly odchylenieStandardoweX: SVGFEDropShadowElement['stdDeviationX'];
  readonly odchylenieStandardoweY: SVGFEDropShadowElement['stdDeviationY'];
  ustawOdchylenieStandardowe: SVGFEDropShadowElement['setStdDeviation'];
}
interface SVGFEGaussianBlurElement {
  readonly wejście1: SVGFEGaussianBlurElement['in1'];
  readonly odchylenieStandardoweX: SVGFEGaussianBlurElement['stdDeviationX'];
  readonly odchylenieStandardoweY: SVGFEGaussianBlurElement['stdDeviationY'];
  ustawOdchylenieStandardowe: SVGFEGaussianBlurElement['setStdDeviation'];
}
interface SVGFEImageElement {
  readonly zachowajProporcje: SVGFEImageElement['preserveAspectRatio'];
}
interface SVGFEMergeNodeElement {
  readonly wejście1: SVGFEMergeNodeElement['in1'];
}
interface SVGFEMorphologyElement {
  readonly wejście1: SVGFEMorphologyElement['in1'];
  readonly promieńX: SVGFEMorphologyElement['radiusX'];
  readonly promieńY: SVGFEMorphologyElement['radiusY'];
  readonly SVG_OPERATOR_MORFOLOGII_NIEZNANY: SVGFEMorphologyElement['SVG_MORPHOLOGY_OPERATOR_UNKNOWN'];
  readonly SVG_OPERATOR_MORFOLOGII_EROZJA: SVGFEMorphologyElement['SVG_MORPHOLOGY_OPERATOR_ERODE'];
  readonly SVG_OPERATOR_MORFOLOGII_DYLATACJA: SVGFEMorphologyElement['SVG_MORPHOLOGY_OPERATOR_DILATE'];
}
interface SVGFEOffsetElement {
  readonly wejście1: SVGFEOffsetElement['in1'];
}
interface SVGFEPointLightElement {
  readonly współrzędnaZ: SVGFEPointLightElement['z'];
}
interface SVGFESpecularLightingElement {
  readonly wejście1: SVGFESpecularLightingElement['in1'];
  readonly długośćJednostkiJądraX: SVGFESpecularLightingElement['kernelUnitLengthX'];
  readonly długośćJednostkiJądraY: SVGFESpecularLightingElement['kernelUnitLengthY'];
  readonly stałaOdbiciaZwierciadlanego: SVGFESpecularLightingElement['specularConstant'];
  readonly wykładnikOdbiciaZwierciadlanego: SVGFESpecularLightingElement['specularExponent'];
  readonly skalaPowierzchni: SVGFESpecularLightingElement['surfaceScale'];
}
interface SVGFESpotLightElement {
  readonly granicznyKątStożka: SVGFESpotLightElement['limitingConeAngle'];
  readonly celujeWX: SVGFESpotLightElement['pointsAtX'];
  readonly celujeWY: SVGFESpotLightElement['pointsAtY'];
  readonly celujeWZ: SVGFESpotLightElement['pointsAtZ'];
  readonly wykładnikOdbiciaZwierciadlanego: SVGFESpotLightElement['specularExponent'];
  readonly współrzędnaZ: SVGFESpotLightElement['z'];
}
interface SVGFETileElement {
  readonly wejście1: SVGFETileElement['in1'];
}
interface SVGFETurbulenceElement {
  readonly częstotliwośćBazowaX: SVGFETurbulenceElement['baseFrequencyX'];
  readonly częstotliwośćBazowaY: SVGFETurbulenceElement['baseFrequencyY'];
  readonly liczbaOktaw: SVGFETurbulenceElement['numOctaves'];
  readonly ziarno: SVGFETurbulenceElement['seed'];
  readonly zszywajKafelki: SVGFETurbulenceElement['stitchTiles'];
  readonly rodzajZdarzenia: SVGFETurbulenceElement['type'];
  readonly SVG_TYP_TURBULENCJI_NIEZNANY: SVGFETurbulenceElement['SVG_TURBULENCE_TYPE_UNKNOWN'];
  readonly SVG_TYP_TURBULENCJI_SZUM_FRAKTALNY: SVGFETurbulenceElement['SVG_TURBULENCE_TYPE_FRACTALNOISE'];
  readonly SVG_TYP_TURBULENCJI_TURBULENCJA: SVGFETurbulenceElement['SVG_TURBULENCE_TYPE_TURBULENCE'];
  readonly SVG_TYP_ZSZYWANIA_NIEZNANY: SVGFETurbulenceElement['SVG_STITCHTYPE_UNKNOWN'];
  readonly SVG_TYP_ZSZYWANIA_ZSZYWANIE: SVGFETurbulenceElement['SVG_STITCHTYPE_STITCH'];
  readonly SVG_TYP_ZSZYWANIA_BEZ_ZSZYWANIA: SVGFETurbulenceElement['SVG_STITCHTYPE_NOSTITCH'];
}
interface SVGFilterElement {
  readonly jednostkiFiltra: SVGFilterElement['filterUnits'];
  readonly wysokośćWłasna: SVGFilterElement['height'];
  readonly jednostkiPrymitywów: SVGFilterElement['primitiveUnits'];
  readonly szerokośćWłasna: SVGFilterElement['width'];
}
interface SVGFilterPrimitiveStandardAttributes {
  readonly wysokośćWłasna: SVGFilterPrimitiveStandardAttributes['height'];
  readonly wynik: SVGFilterPrimitiveStandardAttributes['result'];
  readonly szerokośćWłasna: SVGFilterPrimitiveStandardAttributes['width'];
}
interface SVGFitToViewBox {
  readonly zachowajProporcje: SVGFitToViewBox['preserveAspectRatio'];
  readonly ramkaWidoku: SVGFitToViewBox['viewBox'];
}
interface SVGForeignObjectElement {
  readonly wysokośćWłasna: SVGForeignObjectElement['height'];
  readonly szerokośćWłasna: SVGForeignObjectElement['width'];
}
interface SVGGeometryElement {
  readonly długośćŚcieżki: SVGGeometryElement['pathLength'];
  pobierzPunktNaDługości: SVGGeometryElement['getPointAtLength'];
  pobierzCałkowitąDługość: SVGGeometryElement['getTotalLength'];
  // @tłumaczy isPointInFill
  czyPunktWWypełnieniu(point?: (DOMPointInit | polskie.We_DOMPointInit)): boolean;
  // @tłumaczy isPointInStroke
  czyPunktWObrysie(point?: (DOMPointInit | polskie.We_DOMPointInit)): boolean;
}
interface SVGGradientElement {
  readonly przekształcenieGradientu: SVGGradientElement['gradientTransform'];
  readonly jednostkiGradientu: SVGGradientElement['gradientUnits'];
  readonly metodaRozlewania: SVGGradientElement['spreadMethod'];
  readonly SVG_METODA_ROZLEWANIA_NIEZNANA: SVGGradientElement['SVG_SPREADMETHOD_UNKNOWN'];
  readonly SVG_METODA_ROZLEWANIA_DOPEŁNIENIE: SVGGradientElement['SVG_SPREADMETHOD_PAD'];
  readonly SVG_METODA_ROZLEWANIA_ODBICIE: SVGGradientElement['SVG_SPREADMETHOD_REFLECT'];
  readonly SVG_METODA_ROZLEWANIA_POWTARZANIE: SVGGradientElement['SVG_SPREADMETHOD_REPEAT'];
}
interface SVGGraphicsElement {
  readonly przekształcenie: SVGGraphicsElement['transform'];
  // @tłumaczy getBBox
  pobierzRamkęOtaczającą(options?: (SVGBoundingBoxOptions | polskie.We_SVGBoundingBoxOptions)): DOMRect;
  pobierzMacierzTransformacji: SVGGraphicsElement['getCTM'];
  pobierzMacierzTransformacjiEkranu: SVGGraphicsElement['getScreenCTM'];
}
interface SVGImageElement {
  międzyźródłowość: SVGImageElement['crossOrigin'];
  readonly wysokośćWłasna: SVGImageElement['height'];
  readonly zachowajProporcje: SVGImageElement['preserveAspectRatio'];
  readonly szerokośćWłasna: SVGImageElement['width'];
}
interface SVGLength {
  readonly typJednostki: SVGLength['unitType'];
  wartość: SVGLength['value'];
  wartośćJakoCiąg: SVGLength['valueAsString'];
  wartośćWPodanychJednostkach: SVGLength['valueInSpecifiedUnits'];
  przeliczNaPodaneJednostki: SVGLength['convertToSpecifiedUnits'];
  nowaWartośćWPodanychJednostkach: SVGLength['newValueSpecifiedUnits'];
  readonly SVG_TYP_DŁUGOŚCI_NIEZNANY: SVGLength['SVG_LENGTHTYPE_UNKNOWN'];
  readonly SVG_TYP_DŁUGOŚCI_LICZBA: SVGLength['SVG_LENGTHTYPE_NUMBER'];
  readonly SVG_TYP_DŁUGOŚCI_PROCENT: SVGLength['SVG_LENGTHTYPE_PERCENTAGE'];
  readonly SVG_TYP_DŁUGOŚCI_EM: SVGLength['SVG_LENGTHTYPE_EMS'];
  readonly SVG_TYP_DŁUGOŚCI_EX: SVGLength['SVG_LENGTHTYPE_EXS'];
  readonly SVG_TYP_DŁUGOŚCI_PX: SVGLength['SVG_LENGTHTYPE_PX'];
  readonly SVG_TYP_DŁUGOŚCI_CM: SVGLength['SVG_LENGTHTYPE_CM'];
  readonly SVG_TYP_DŁUGOŚCI_MM: SVGLength['SVG_LENGTHTYPE_MM'];
  readonly SVG_TYP_DŁUGOŚCI_CALE: SVGLength['SVG_LENGTHTYPE_IN'];
  readonly SVG_TYP_DŁUGOŚCI_PT: SVGLength['SVG_LENGTHTYPE_PT'];
  readonly SVG_TYP_DŁUGOŚCI_PC: SVGLength['SVG_LENGTHTYPE_PC'];
}
interface SVGLengthList {
  readonly rozmiar: SVGLengthList['length'];
  readonly liczbaElementów: SVGLengthList['numberOfItems'];
  dołączElement: SVGLengthList['appendItem'];
  wyczyść: SVGLengthList['clear'];
  pobierz: SVGLengthList['getItem'];
  zainicjalizuj: SVGLengthList['initialize'];
  wstawElementPrzed: SVGLengthList['insertItemBefore'];
  skasuj: SVGLengthList['removeItem'];
  zastąpElement: SVGLengthList['replaceItem'];
}
interface SVGMarkerElement {
  readonly wysokośćZnacznika: SVGMarkerElement['markerHeight'];
  readonly jednostkiZnacznika: SVGMarkerElement['markerUnits'];
  readonly szerokośćZnacznika: SVGMarkerElement['markerWidth'];
  readonly kątOrientacji: SVGMarkerElement['orientAngle'];
  readonly typOrientacji: SVGMarkerElement['orientType'];
  readonly odniesienieX: SVGMarkerElement['refX'];
  readonly odniesienieY: SVGMarkerElement['refY'];
  ustawOrientacjęNaKąt: SVGMarkerElement['setOrientToAngle'];
  ustawOrientacjęAutomatyczną: SVGMarkerElement['setOrientToAuto'];
  readonly SVG_JEDNOSTKI_ZNACZNIKA_NIEZNANE: SVGMarkerElement['SVG_MARKERUNITS_UNKNOWN'];
  readonly SVG_JEDNOSTKI_ZNACZNIKA_PRZESTRZEŃ_UŻYTKOWNIKA: SVGMarkerElement['SVG_MARKERUNITS_USERSPACEONUSE'];
  readonly SVG_JEDNOSTKI_ZNACZNIKA_SZEROKOŚĆ_OBRYSU: SVGMarkerElement['SVG_MARKERUNITS_STROKEWIDTH'];
  readonly SVG_ORIENTACJA_ZNACZNIKA_NIEZNANA: SVGMarkerElement['SVG_MARKER_ORIENT_UNKNOWN'];
  readonly SVG_ORIENTACJA_ZNACZNIKA_AUTOMATYCZNA: SVGMarkerElement['SVG_MARKER_ORIENT_AUTO'];
  readonly SVG_ORIENTACJA_ZNACZNIKA_KĄT: SVGMarkerElement['SVG_MARKER_ORIENT_ANGLE'];
}
interface SVGMaskElement {
  readonly wysokośćWłasna: SVGMaskElement['height'];
  readonly jednostkiZawartościMaski: SVGMaskElement['maskContentUnits'];
  readonly jednostkiMaski: SVGMaskElement['maskUnits'];
  readonly szerokośćWłasna: SVGMaskElement['width'];
}
interface SVGNumber {
  wartość: SVGNumber['value'];
}
interface SVGNumberList {
  readonly rozmiar: SVGNumberList['length'];
  readonly liczbaElementów: SVGNumberList['numberOfItems'];
  dołączElement: SVGNumberList['appendItem'];
  wyczyść: SVGNumberList['clear'];
  pobierz: SVGNumberList['getItem'];
  zainicjalizuj: SVGNumberList['initialize'];
  wstawElementPrzed: SVGNumberList['insertItemBefore'];
  skasuj: SVGNumberList['removeItem'];
  zastąpElement: SVGNumberList['replaceItem'];
}
interface SVGPathElement {
  readonly długośćŚcieżki: SVGPathElement['pathLength'];
  pobierzPunktNaDługości: SVGPathElement['getPointAtLength'];
  pobierzCałkowitąDługość: SVGPathElement['getTotalLength'];
}
interface SVGPatternElement {
  readonly wysokośćWłasna: SVGPatternElement['height'];
  readonly jednostkiZawartościWzorca: SVGPatternElement['patternContentUnits'];
  readonly przekształcenieWzorca: SVGPatternElement['patternTransform'];
  readonly jednostkiWzorca: SVGPatternElement['patternUnits'];
  readonly szerokośćWłasna: SVGPatternElement['width'];
}
interface SVGPointList {
  readonly rozmiar: SVGPointList['length'];
  readonly liczbaElementów: SVGPointList['numberOfItems'];
  dołączElement: SVGPointList['appendItem'];
  wyczyść: SVGPointList['clear'];
  pobierz: SVGPointList['getItem'];
  zainicjalizuj: SVGPointList['initialize'];
  wstawElementPrzed: SVGPointList['insertItemBefore'];
  skasuj: SVGPointList['removeItem'];
  zastąpElement: SVGPointList['replaceItem'];
}
interface SVGPreserveAspectRatio {
  wyrównanie: SVGPreserveAspectRatio['align'];
  wpasujLubPrzytnij: SVGPreserveAspectRatio['meetOrSlice'];
  readonly SVG_ZACHOWANIE_PROPORCJI_NIEZNANE: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_UNKNOWN'];
  readonly SVG_ZACHOWANIE_PROPORCJI_BRAK: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_NONE'];
  readonly SVG_ZACHOWANIE_PROPORCJI_XMINYMIN: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_XMINYMIN'];
  readonly SVG_ZACHOWANIE_PROPORCJI_XŚRODEKYMIN: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_XMIDYMIN'];
  readonly SVG_ZACHOWANIE_PROPORCJI_XMAKSYMIN: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_XMAXYMIN'];
  readonly SVG_ZACHOWANIE_PROPORCJI_XMINYŚRODEK: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_XMINYMID'];
  readonly SVG_ZACHOWANIE_PROPORCJI_XŚRODEKYŚRODEK: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_XMIDYMID'];
  readonly SVG_ZACHOWANIE_PROPORCJI_XMAKSYŚRODEK: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_XMAXYMID'];
  readonly SVG_ZACHOWANIE_PROPORCJI_XMINYMAKS: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_XMINYMAX'];
  readonly SVG_ZACHOWANIE_PROPORCJI_XŚRODEKYMAKS: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_XMIDYMAX'];
  readonly SVG_ZACHOWANIE_PROPORCJI_XMAKSYMAKS: SVGPreserveAspectRatio['SVG_PRESERVEASPECTRATIO_XMAXYMAX'];
  readonly SVG_WPASOWANIE_LUB_PRZYCIĘCIE_NIEZNANE: SVGPreserveAspectRatio['SVG_MEETORSLICE_UNKNOWN'];
  readonly SVG_WPASOWANIE_LUB_PRZYCIĘCIE_WPASUJ: SVGPreserveAspectRatio['SVG_MEETORSLICE_MEET'];
  readonly SVG_WPASOWANIE_LUB_PRZYCIĘCIE_PRZYTNIJ: SVGPreserveAspectRatio['SVG_MEETORSLICE_SLICE'];
}
interface SVGRectElement {
  readonly wysokośćWłasna: SVGRectElement['height'];
  readonly szerokośćWłasna: SVGRectElement['width'];
}
interface SVGSVGElement {
  bieżącaSkala: SVGSVGElement['currentScale'];
  readonly bieżącePrzesunięcie: SVGSVGElement['currentTranslate'];
  readonly wysokośćWłasna: SVGSVGElement['height'];
  readonly szerokośćWłasna: SVGSVGElement['width'];
  animacjeWstrzymane: SVGSVGElement['animationsPaused'];
  sprawdźObjęcie: SVGSVGElement['checkEnclosure'];
  sprawdźPrzecięcie: SVGSVGElement['checkIntersection'];
  utwórzKątSVG: SVGSVGElement['createSVGAngle'];
  utwórzDługośćSVG: SVGSVGElement['createSVGLength'];
  utwórzMacierzSVG: SVGSVGElement['createSVGMatrix'];
  utwórzLiczbęSVG: SVGSVGElement['createSVGNumber'];
  utwórzPunktSVG: SVGSVGElement['createSVGPoint'];
  utwórzProstokątSVG: SVGSVGElement['createSVGRect'];
  utwórzPrzekształcenieSVG: SVGSVGElement['createSVGTransform'];
  // @tłumaczy createSVGTransformFromMatrix
  utwórzPrzekształcenieSVGZMacierzy(matrix?: (DOMMatrix2DInit | polskie.We_DOMMatrix2DInit)): SVGTransform;
  odznaczWszystko: SVGSVGElement['deselectAll'];
  wymuśPrzerysowanie: SVGSVGElement['forceRedraw'];
  pobierzBieżącyCzas: SVGSVGElement['getCurrentTime'];
  znajdźPoId: SVGSVGElement['getElementById'];
  pobierzListęObjętych: SVGSVGElement['getEnclosureList'];
  pobierzListęPrzecięć: SVGSVGElement['getIntersectionList'];
  wstrzymajAnimacje: SVGSVGElement['pauseAnimations'];
  ustawBieżącyCzas: SVGSVGElement['setCurrentTime'];
  zawieśPrzerysowywanie: SVGSVGElement['suspendRedraw'];
  wznówAnimacje: SVGSVGElement['unpauseAnimations'];
  wznówPrzerysowywanie: SVGSVGElement['unsuspendRedraw'];
  wznówWszystkiePrzerysowywania: SVGSVGElement['unsuspendRedrawAll'];
}
interface SVGScriptElement {
  rodzajZdarzenia: SVGScriptElement['type'];
}
interface SVGStopElement {
  readonly przesunięcie: SVGStopElement['offset'];
}
interface SVGStringList {
  readonly rozmiar: SVGStringList['length'];
  readonly liczbaElementów: SVGStringList['numberOfItems'];
  dołączElement: SVGStringList['appendItem'];
  wyczyść: SVGStringList['clear'];
  pobierz: SVGStringList['getItem'];
  zainicjalizuj: SVGStringList['initialize'];
  wstawElementPrzed: SVGStringList['insertItemBefore'];
  skasuj: SVGStringList['removeItem'];
  zastąpElement: SVGStringList['replaceItem'];
}
interface SVGStyleElement {
  wyłączony: SVGStyleElement['disabled'];
  tytuł: SVGStyleElement['title'];
  rodzajZdarzenia: SVGStyleElement['type'];
}
interface SVGTests {
  readonly wymaganeRozszerzenia: SVGTests['requiredExtensions'];
  readonly językSystemu: SVGTests['systemLanguage'];
}
interface SVGTextContentElement {
  readonly dopasowanieDługości: SVGTextContentElement['lengthAdjust'];
  readonly długośćTekstu: SVGTextContentElement['textLength'];
  // @tłumaczy getCharNumAtPosition
  pobierzNumerZnakuNaPozycji(point?: (DOMPointInit | polskie.We_DOMPointInit)): number;
  pobierzObliczonąDługośćTekstu: SVGTextContentElement['getComputedTextLength'];
  pobierzPozycjęKońcaZnaku: SVGTextContentElement['getEndPositionOfChar'];
  pobierzObszarZnaku: SVGTextContentElement['getExtentOfChar'];
  pobierzLiczbęZnaków: SVGTextContentElement['getNumberOfChars'];
  pobierzObrótZnaku: SVGTextContentElement['getRotationOfChar'];
  pobierzPozycjęPoczątkuZnaku: SVGTextContentElement['getStartPositionOfChar'];
  pobierzDługośćPodciągu: SVGTextContentElement['getSubStringLength'];
  zaznaczPodciąg: SVGTextContentElement['selectSubString'];
  readonly DOPASOWANIE_DŁUGOŚCI_NIEZNANE: SVGTextContentElement['LENGTHADJUST_UNKNOWN'];
  readonly DOPASOWANIE_DŁUGOŚCI_ODSTĘPAMI: SVGTextContentElement['LENGTHADJUST_SPACING'];
  readonly DOPASOWANIE_DŁUGOŚCI_ODSTĘPAMI_I_GLIFAMI: SVGTextContentElement['LENGTHADJUST_SPACINGANDGLYPHS'];
}
interface SVGTextPathElement {
  readonly metoda: SVGTextPathElement['method'];
  readonly rozmieszczanieOdstępów: SVGTextPathElement['spacing'];
  readonly przesunięciePoczątku: SVGTextPathElement['startOffset'];
  readonly METODA_TEKSTU_NA_ŚCIEŻCE_NIEZNANA: SVGTextPathElement['TEXTPATH_METHODTYPE_UNKNOWN'];
  readonly METODA_TEKSTU_NA_ŚCIEŻCE_WYRÓWNANIE: SVGTextPathElement['TEXTPATH_METHODTYPE_ALIGN'];
  readonly METODA_TEKSTU_NA_ŚCIEŻCE_ROZCIĄGNIĘCIE: SVGTextPathElement['TEXTPATH_METHODTYPE_STRETCH'];
  readonly ODSTĘPY_TEKSTU_NA_ŚCIEŻCE_NIEZNANE: SVGTextPathElement['TEXTPATH_SPACINGTYPE_UNKNOWN'];
  readonly ODSTĘPY_TEKSTU_NA_ŚCIEŻCE_AUTOMATYCZNE: SVGTextPathElement['TEXTPATH_SPACINGTYPE_AUTO'];
  readonly ODSTĘPY_TEKSTU_NA_ŚCIEŻCE_DOKŁADNE: SVGTextPathElement['TEXTPATH_SPACINGTYPE_EXACT'];
}
interface SVGTextPositioningElement {
  readonly obróć: SVGTextPositioningElement['rotate'];
}
interface SVGTransform {
  readonly kąt: SVGTransform['angle'];
  readonly macierz: SVGTransform['matrix'];
  readonly rodzajZdarzenia: SVGTransform['type'];
  // @tłumaczy setMatrix
  ustawMacierz(matrix?: (DOMMatrix2DInit | polskie.We_DOMMatrix2DInit)): void;
  ustawObrót: SVGTransform['setRotate'];
  ustawSkalę: SVGTransform['setScale'];
  ustawPochylenieX: SVGTransform['setSkewX'];
  ustawPochylenieY: SVGTransform['setSkewY'];
  ustawPrzesunięcie: SVGTransform['setTranslate'];
  readonly SVG_PRZEKSZTAŁCENIE_NIEZNANE: SVGTransform['SVG_TRANSFORM_UNKNOWN'];
  readonly SVG_PRZEKSZTAŁCENIE_MACIERZ: SVGTransform['SVG_TRANSFORM_MATRIX'];
  readonly SVG_PRZEKSZTAŁCENIE_PRZESUNIĘCIE: SVGTransform['SVG_TRANSFORM_TRANSLATE'];
  readonly SVG_PRZEKSZTAŁCENIE_SKALOWANIE: SVGTransform['SVG_TRANSFORM_SCALE'];
  readonly SVG_PRZEKSZTAŁCENIE_OBRÓT: SVGTransform['SVG_TRANSFORM_ROTATE'];
  readonly SVG_PRZEKSZTAŁCENIE_POCHYLENIE_X: SVGTransform['SVG_TRANSFORM_SKEWX'];
  readonly SVG_PRZEKSZTAŁCENIE_POCHYLENIE_Y: SVGTransform['SVG_TRANSFORM_SKEWY'];
}
interface SVGTransformList {
  readonly rozmiar: SVGTransformList['length'];
  readonly liczbaElementów: SVGTransformList['numberOfItems'];
  dołączElement: SVGTransformList['appendItem'];
  wyczyść: SVGTransformList['clear'];
  skonsoliduj: SVGTransformList['consolidate'];
  // @tłumaczy createSVGTransformFromMatrix
  utwórzPrzekształcenieSVGZMacierzy(matrix?: (DOMMatrix2DInit | polskie.We_DOMMatrix2DInit)): SVGTransform;
  pobierz: SVGTransformList['getItem'];
  zainicjalizuj: SVGTransformList['initialize'];
  wstawElementPrzed: SVGTransformList['insertItemBefore'];
  skasuj: SVGTransformList['removeItem'];
  zastąpElement: SVGTransformList['replaceItem'];
}
interface SVGURIReference {
  readonly adres: SVGURIReference['href'];
}
interface SVGUnitTypes {
  readonly SVG_TYP_JEDNOSTKI_NIEZNANY: SVGUnitTypes['SVG_UNIT_TYPE_UNKNOWN'];
  readonly SVG_TYP_JEDNOSTKI_PRZESTRZEŃ_UŻYTKOWNIKA: SVGUnitTypes['SVG_UNIT_TYPE_USERSPACEONUSE'];
  readonly SVG_TYP_JEDNOSTKI_RAMKA_OTACZAJĄCA_OBIEKTU: SVGUnitTypes['SVG_UNIT_TYPE_OBJECTBOUNDINGBOX'];
}
interface SVGUseElement {
  readonly wysokośćWłasna: SVGUseElement['height'];
  readonly szerokośćWłasna: SVGUseElement['width'];
}
interface Screen {
  readonly dostępnaWysokość: Screen['availHeight'];
  readonly dostępnaSzerokość: Screen['availWidth'];
  readonly głębiaKolorów: Screen['colorDepth'];
  readonly wysokośćWłasna: Screen['height'];
  readonly orientacja: Screen['orientation'];
  readonly głębiaPiksela: Screen['pixelDepth'];
  readonly szerokośćWłasna: Screen['width'];
}
interface ScreenOrientation {
  readonly kąt: ScreenOrientation['angle'];
  przyZmianie: ScreenOrientation['onchange'];
  readonly rodzajZdarzenia: ScreenOrientation['type'];
  odblokuj: ScreenOrientation['unlock'];
}
interface ScriptProcessorNode {
  readonly rozmiarBufora: ScriptProcessorNode['bufferSize'];
  przyPrzetwarzaniuDźwięku: ScriptProcessorNode['onaudioprocess'];
}
interface SecurityPolicyViolationEvent {
  readonly zablokowanyURI: SecurityPolicyViolationEvent['blockedURI'];
  readonly numerKolumny: SecurityPolicyViolationEvent['columnNumber'];
  readonly sposóbEgzekwowania: SecurityPolicyViolationEvent['disposition'];
  readonly uriDokumentu: SecurityPolicyViolationEvent['documentURI'];
  readonly obowiązującaDyrektywa: SecurityPolicyViolationEvent['effectiveDirective'];
  readonly numerWiersza: SecurityPolicyViolationEvent['lineNumber'];
  readonly oryginalnaPolityka: SecurityPolicyViolationEvent['originalPolicy'];
  readonly stronaOdsyłająca: SecurityPolicyViolationEvent['referrer'];
  readonly próbka: SecurityPolicyViolationEvent['sample'];
  readonly plikŹródłowy: SecurityPolicyViolationEvent['sourceFile'];
  readonly kodStatusu: SecurityPolicyViolationEvent['statusCode'];
  readonly naruszonaDyrektywa: SecurityPolicyViolationEvent['violatedDirective'];
}
interface Selection {
  readonly węzełZakotwiczenia: Selection['anchorNode'];
  readonly przesunięcieZakotwiczenia: Selection['anchorOffset'];
  readonly kierunek: Selection['direction'];
  readonly węzełFokusu: Selection['focusNode'];
  readonly przesunięcieFokusu: Selection['focusOffset'];
  readonly czyZwinięty: Selection['isCollapsed'];
  readonly liczbaZakresów: Selection['rangeCount'];
  readonly rodzajZdarzenia: Selection['type'];
  dodajZakres: Selection['addRange'];
  zwiń: Selection['collapse'];
  zwińDoKońca: Selection['collapseToEnd'];
  zwińDoPoczątku: Selection['collapseToStart'];
  zawieraWęzeł: Selection['containsNode'];
  skasujZDokumentu: Selection['deleteFromDocument'];
  opróżnij: Selection['empty'];
  rozszerz: Selection['extend'];
  // @tłumaczy getComposedRanges
  pobierzZłożoneZakresy(options?: (GetComposedRangesOptions | polskie.We_GetComposedRangesOptions)): StaticRange[];
  pobierzZakresNaPozycji: Selection['getRangeAt'];
  zmodyfikujZaznaczenie: Selection['modify'];
  usuńWszystkieZakresy: Selection['removeAllRanges'];
  usuńZakres: Selection['removeRange'];
  zaznaczWszystkieDzieci: Selection['selectAllChildren'];
  ustawPodstawęIZasięg: Selection['setBaseAndExtent'];
  ustawPozycję: Selection['setPosition'];
  naCiąg: Selection['toString'];
}
interface ServiceWorker {
  przyZmianieStanu: ServiceWorker['onstatechange'];
  readonly urlSkryptu: ServiceWorker['scriptURL'];
  readonly stan: ServiceWorker['state'];
  // @tłumaczy postMessage
  wyślijWiadomość(message: any, transfer: Transferable[]): void;
  wyślijWiadomość(message: any, options?: (StructuredSerializeOptions | polskie.We_StructuredSerializeOptions)): void;
}
interface ServiceWorkerContainer {
  readonly kontroler: ServiceWorkerContainer['controller'];
  przyZmianieKontrolera: ServiceWorkerContainer['oncontrollerchange'];
  przyWiadomości: ServiceWorkerContainer['onmessage'];
  przyBłędzieWiadomości: ServiceWorkerContainer['onmessageerror'];
  readonly gotowość: ServiceWorkerContainer['ready'];
  pobierzRejestrację: ServiceWorkerContainer['getRegistration'];
  pobierzRejestracje: ServiceWorkerContainer['getRegistrations'];
  // @tłumaczy register
  zarejestruj(scriptURL: string | URL, options?: (RegistrationOptions | polskie.We_RegistrationOptions)): Promise<ServiceWorkerRegistration>;
  rozpocznijWiadomości: ServiceWorkerContainer['startMessages'];
}
interface ServiceWorkerRegistration {
  readonly aktywny: ServiceWorkerRegistration['active'];
  readonly menedżerCiasteczek: ServiceWorkerRegistration['cookies'];
  readonly instalowany: ServiceWorkerRegistration['installing'];
  readonly wstępneŁadowanieNawigacji: ServiceWorkerRegistration['navigationPreload'];
  przyZnalezieniuAktualizacji: ServiceWorkerRegistration['onupdatefound'];
  readonly menedżerPush: ServiceWorkerRegistration['pushManager'];
  readonly zakresDziałania: ServiceWorkerRegistration['scope'];
  readonly aktualizacjaPrzezPamięćPodręczną: ServiceWorkerRegistration['updateViaCache'];
  readonly oczekiwanie: ServiceWorkerRegistration['waiting'];
  // @tłumaczy getNotifications
  pobierzPowiadomienia(filter?: (GetNotificationOptions | polskie.We_GetNotificationOptions)): Promise<Notification[]>;
  // @tłumaczy showNotification
  pokażPowiadomienie(title: string, options?: (NotificationOptions | polskie.We_NotificationOptions)): Promise<void>;
  wyrejestruj: ServiceWorkerRegistration['unregister'];
  zaktualizuj: ServiceWorkerRegistration['update'];
}
interface ShadowRoot {
  readonly możnaKlonować: ShadowRoot['clonable'];
  readonly delegujeFokus: ShadowRoot['delegatesFocus'];
  readonly gospodarz: ShadowRoot['host'];
  wnętrzeHTML: ShadowRoot['innerHTML'];
  readonly tryb: ShadowRoot['mode'];
  przyZmianieSzczeliny: ShadowRoot['onslotchange'];
  readonly serializowalny: ShadowRoot['serializable'];
  readonly przydziałSzczelin: ShadowRoot['slotAssignment'];
  // @tłumaczy getHTML
  pobierzHTML(options?: (GetHTMLOptions | polskie.We_GetHTMLOptions)): string;
  ustawHTMLBezOchrony: ShadowRoot['setHTMLUnsafe'];
}
interface Slottable {
  readonly przypisanaSzczelina: Slottable['assignedSlot'];
}
interface SourceBuffer {
  koniecOknaDołączania: SourceBuffer['appendWindowEnd'];
  początekOknaDołączania: SourceBuffer['appendWindowStart'];
  readonly zbuforowane: SourceBuffer['buffered'];
  tryb: SourceBuffer['mode'];
  gdyPrzerwano: SourceBuffer['onabort'];
  przyBłędzie: SourceBuffer['onerror'];
  przyAktualizacji: SourceBuffer['onupdate'];
  przyKońcuAktualizacji: SourceBuffer['onupdateend'];
  przyPoczątkuAktualizacji: SourceBuffer['onupdatestart'];
  przesunięcieSygnaturyCzasowej: SourceBuffer['timestampOffset'];
  readonly trwaAktualizacja: SourceBuffer['updating'];
  przerwij: SourceBuffer['abort'];
  dołączBufor: SourceBuffer['appendBuffer'];
  zmieńTyp: SourceBuffer['changeType'];
  usuń: SourceBuffer['remove'];
}
interface SourceBufferList {
  readonly rozmiar: SourceBufferList['length'];
  przyDodaniuBuforaŹródłowego: SourceBufferList['onaddsourcebuffer'];
  przyUsunięciuBuforaŹródłowego: SourceBufferList['onremovesourcebuffer'];
}
interface SpeechRecognitionAlternative {
  readonly pewność: SpeechRecognitionAlternative['confidence'];
  readonly transkrypcja: SpeechRecognitionAlternative['transcript'];
}
interface SpeechRecognitionResult {
  readonly czyOstateczny: SpeechRecognitionResult['isFinal'];
  readonly rozmiar: SpeechRecognitionResult['length'];
  elementNaPozycji: SpeechRecognitionResult['item'];
}
interface SpeechRecognitionResultList {
  readonly rozmiar: SpeechRecognitionResultList['length'];
  elementNaPozycji: SpeechRecognitionResultList['item'];
}
interface SpeechSynthesis {
  przyZmianieGłosów: SpeechSynthesis['onvoiceschanged'];
  readonly wstrzymany: SpeechSynthesis['paused'];
  readonly oczekujący: SpeechSynthesis['pending'];
  readonly trwaMówienie: SpeechSynthesis['speaking'];
  anuluj: SpeechSynthesis['cancel'];
  pobierzGłosy: SpeechSynthesis['getVoices'];
  wstrzymaj: SpeechSynthesis['pause'];
  wznów: SpeechSynthesis['resume'];
  powiedz: SpeechSynthesis['speak'];
}
interface SpeechSynthesisErrorEvent {
  readonly błąd: SpeechSynthesisErrorEvent['error'];
}
interface SpeechSynthesisEvent {
  readonly indeksZnaku: SpeechSynthesisEvent['charIndex'];
  readonly długośćWZnakach: SpeechSynthesisEvent['charLength'];
  readonly upłyniętyCzas: SpeechSynthesisEvent['elapsedTime'];
  readonly nazwa: SpeechSynthesisEvent['name'];
  readonly wypowiedź: SpeechSynthesisEvent['utterance'];
}
interface SpeechSynthesisUtterance {
  kodJęzyka: SpeechSynthesisUtterance['lang'];
  przyGranicyMowy: SpeechSynthesisUtterance['onboundary'];
  przyKońcu: SpeechSynthesisUtterance['onend'];
  przyBłędzie: SpeechSynthesisUtterance['onerror'];
  przyOsiągnięciuZnacznika: SpeechSynthesisUtterance['onmark'];
  przyWstrzymaniu: SpeechSynthesisUtterance['onpause'];
  przyWznowieniu: SpeechSynthesisUtterance['onresume'];
  przyRozpoczęciu: SpeechSynthesisUtterance['onstart'];
  wysokośćTonu: SpeechSynthesisUtterance['pitch'];
  tempoMowy: SpeechSynthesisUtterance['rate'];
  jakoTekst: SpeechSynthesisUtterance['text'];
  głos: SpeechSynthesisUtterance['voice'];
  głośność: SpeechSynthesisUtterance['volume'];
}
interface SpeechSynthesisVoice {
  readonly domyślny: SpeechSynthesisVoice['default'];
  readonly kodJęzyka: SpeechSynthesisVoice['lang'];
  readonly usługaLokalna: SpeechSynthesisVoice['localService'];
  readonly nazwa: SpeechSynthesisVoice['name'];
  readonly uriGłosu: SpeechSynthesisVoice['voiceURI'];
}
interface StereoPannerNode {
  readonly panorama: StereoPannerNode['pan'];
}
interface StorageEvent {
  readonly klucz: StorageEvent['key'];
  readonly nowaWartość: StorageEvent['newValue'];
  readonly staraWartość: StorageEvent['oldValue'];
  readonly obszarPamięci: StorageEvent['storageArea'];
  zainicjujZdarzeniePamięci: StorageEvent['initStorageEvent'];
}
interface StorageManager {
  // @tłumaczy estimate
  oszacuj(): Promise<(StorageEstimate & polskie.Wy_StorageEstimate)>;
  pobierzKatalog: StorageManager['getDirectory'];
  utrwal: StorageManager['persist'];
  czyUtrwalone: StorageManager['persisted'];
}
interface StylePropertyMap {
  dołącz: StylePropertyMap['append'];
  wyczyść: StylePropertyMap['clear'];
  skasuj: StylePropertyMap['delete'];
  ustaw: StylePropertyMap['set'];
}
interface StylePropertyMapReadOnly {
  readonly rozmiar: StylePropertyMapReadOnly['size'];
  pobierz: StylePropertyMapReadOnly['get'];
  pobierzWszystkie: StylePropertyMapReadOnly['getAll'];
  ma: StylePropertyMapReadOnly['has'];
  dlaKażdego: StylePropertyMapReadOnly['forEach'];
  pary: StylePropertyMapReadOnly['entries'];
  klucze: StylePropertyMapReadOnly['keys'];
  wartości: StylePropertyMapReadOnly['values'];
}
interface StyleSheet {
  wyłączony: StyleSheet['disabled'];
  readonly adres: StyleSheet['href'];
  readonly węzełWłaściciel: StyleSheet['ownerNode'];
  readonly nadrzędnyArkuszStylów: StyleSheet['parentStyleSheet'];
  readonly tytuł: StyleSheet['title'];
  readonly rodzajZdarzenia: StyleSheet['type'];
}
interface StyleSheetList {
  readonly rozmiar: StyleSheetList['length'];
  elementNaPozycji: StyleSheetList['item'];
}
interface SubmitEvent {
  readonly przyciskWysyłający: SubmitEvent['submitter'];
}
interface SubtleCrypto {
  // @tłumaczy decrypt
  odszyfruj(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaOaepParams | polskie.We_RsaOaepParams) | (AesCtrParams | polskie.We_AesCtrParams) | (AesCbcParams | polskie.We_AesCbcParams) | (AesGcmParams | polskie.We_AesGcmParams), key: CryptoKey, data: BufferSource): Promise<ArrayBuffer>;
  // @tłumaczy deriveBits
  wyprowadźBity(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (EcdhKeyDeriveParams | polskie.We_EcdhKeyDeriveParams) | (HkdfParams | polskie.We_HkdfParams) | (Pbkdf2Params | polskie.We_Pbkdf2Params), baseKey: CryptoKey, length?: number | null): Promise<ArrayBuffer>;
  // @tłumaczy deriveKey
  wyprowadźKlucz(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (EcdhKeyDeriveParams | polskie.We_EcdhKeyDeriveParams) | (HkdfParams | polskie.We_HkdfParams) | (Pbkdf2Params | polskie.We_Pbkdf2Params), baseKey: CryptoKey, derivedKeyType: (AlgorithmIdentifier | polskie.We_Algorithm) | (AesDerivedKeyParams | polskie.We_AesDerivedKeyParams) | (HmacImportParams | polskie.We_HmacImportParams) | (HkdfParams | polskie.We_HkdfParams) | (Pbkdf2Params | polskie.We_Pbkdf2Params), extractable: boolean, keyUsages: KeyUsage[]): Promise<CryptoKey>;
  wyprowadźKlucz(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (EcdhKeyDeriveParams | polskie.We_EcdhKeyDeriveParams) | (HkdfParams | polskie.We_HkdfParams) | (Pbkdf2Params | polskie.We_Pbkdf2Params), baseKey: CryptoKey, derivedKeyType: (AlgorithmIdentifier | polskie.We_Algorithm) | (AesDerivedKeyParams | polskie.We_AesDerivedKeyParams) | (HmacImportParams | polskie.We_HmacImportParams) | (HkdfParams | polskie.We_HkdfParams) | (Pbkdf2Params | polskie.We_Pbkdf2Params), extractable: boolean, keyUsages: Iterable<KeyUsage>): Promise<CryptoKey>;
  // @tłumaczy digest
  skrótKryptograficzny(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm), data: BufferSource): Promise<ArrayBuffer>;
  // @tłumaczy encrypt
  zaszyfruj(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaOaepParams | polskie.We_RsaOaepParams) | (AesCtrParams | polskie.We_AesCtrParams) | (AesCbcParams | polskie.We_AesCbcParams) | (AesGcmParams | polskie.We_AesGcmParams), key: CryptoKey, data: BufferSource): Promise<ArrayBuffer>;
  wyeksportujKlucz: SubtleCrypto['exportKey'];
  // @tłumaczy generateKey
  wygenerujKlucz(algorithm: "Ed25519" | { name: "Ed25519" }, extractable: boolean, keyUsages: ReadonlyArray<"sign" | "verify">): Promise<(CryptoKeyPair & polskie.Wy_CryptoKeyPair)>;
  wygenerujKlucz(algorithm: (RsaHashedKeyGenParams | polskie.We_RsaHashedKeyGenParams) | (EcKeyGenParams | polskie.We_EcKeyGenParams), extractable: boolean, keyUsages: ReadonlyArray<KeyUsage>): Promise<(CryptoKeyPair & polskie.Wy_CryptoKeyPair)>;
  wygenerujKlucz(algorithm: (AesKeyGenParams | polskie.We_AesKeyGenParams) | (HmacKeyGenParams | polskie.We_HmacKeyGenParams) | (Pbkdf2Params | polskie.We_Pbkdf2Params), extractable: boolean, keyUsages: ReadonlyArray<KeyUsage>): Promise<CryptoKey>;
  wygenerujKlucz(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm), extractable: boolean, keyUsages: KeyUsage[]): Promise<(CryptoKeyPair & polskie.Wy_CryptoKeyPair) | CryptoKey>;
  wygenerujKlucz(algorithm: "Ed25519" | { name: "Ed25519" }, extractable: boolean, keyUsages: ReadonlyArray<"sign" | "verify">): Promise<(CryptoKeyPair & polskie.Wy_CryptoKeyPair)>;
  wygenerujKlucz(algorithm: (RsaHashedKeyGenParams | polskie.We_RsaHashedKeyGenParams) | (EcKeyGenParams | polskie.We_EcKeyGenParams), extractable: boolean, keyUsages: ReadonlyArray<KeyUsage>): Promise<(CryptoKeyPair & polskie.Wy_CryptoKeyPair)>;
  wygenerujKlucz(algorithm: (AesKeyGenParams | polskie.We_AesKeyGenParams) | (HmacKeyGenParams | polskie.We_HmacKeyGenParams) | (Pbkdf2Params | polskie.We_Pbkdf2Params), extractable: boolean, keyUsages: ReadonlyArray<KeyUsage>): Promise<CryptoKey>;
  wygenerujKlucz(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm), extractable: boolean, keyUsages: Iterable<KeyUsage>): Promise<(CryptoKeyPair & polskie.Wy_CryptoKeyPair) | CryptoKey>;
  // @tłumaczy importKey
  zaimportujKlucz(format: "jwk", keyData: JsonWebKey, algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaHashedImportParams | polskie.We_RsaHashedImportParams) | (EcKeyImportParams | polskie.We_EcKeyImportParams) | (HmacImportParams | polskie.We_HmacImportParams) | (AesKeyAlgorithm | polskie.We_AesKeyAlgorithm), extractable: boolean, keyUsages: ReadonlyArray<KeyUsage>): Promise<CryptoKey>;
  zaimportujKlucz(format: Exclude<KeyFormat, "jwk">, keyData: BufferSource, algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaHashedImportParams | polskie.We_RsaHashedImportParams) | (EcKeyImportParams | polskie.We_EcKeyImportParams) | (HmacImportParams | polskie.We_HmacImportParams) | (AesKeyAlgorithm | polskie.We_AesKeyAlgorithm), extractable: boolean, keyUsages: KeyUsage[]): Promise<CryptoKey>;
  zaimportujKlucz(format: "jwk", keyData: JsonWebKey, algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaHashedImportParams | polskie.We_RsaHashedImportParams) | (EcKeyImportParams | polskie.We_EcKeyImportParams) | (HmacImportParams | polskie.We_HmacImportParams) | (AesKeyAlgorithm | polskie.We_AesKeyAlgorithm), extractable: boolean, keyUsages: ReadonlyArray<KeyUsage>): Promise<CryptoKey>;
  zaimportujKlucz(format: Exclude<KeyFormat, "jwk">, keyData: BufferSource, algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaHashedImportParams | polskie.We_RsaHashedImportParams) | (EcKeyImportParams | polskie.We_EcKeyImportParams) | (HmacImportParams | polskie.We_HmacImportParams) | (AesKeyAlgorithm | polskie.We_AesKeyAlgorithm), extractable: boolean, keyUsages: Iterable<KeyUsage>): Promise<CryptoKey>;
  // @tłumaczy sign
  znak(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaPssParams | polskie.We_RsaPssParams) | (EcdsaParams | polskie.We_EcdsaParams), key: CryptoKey, data: BufferSource): Promise<ArrayBuffer>;
  // @tłumaczy unwrapKey
  rozpakujKlucz(format: KeyFormat, wrappedKey: BufferSource, unwrappingKey: CryptoKey, unwrapAlgorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaOaepParams | polskie.We_RsaOaepParams) | (AesCtrParams | polskie.We_AesCtrParams) | (AesCbcParams | polskie.We_AesCbcParams) | (AesGcmParams | polskie.We_AesGcmParams), unwrappedKeyAlgorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaHashedImportParams | polskie.We_RsaHashedImportParams) | (EcKeyImportParams | polskie.We_EcKeyImportParams) | (HmacImportParams | polskie.We_HmacImportParams) | (AesKeyAlgorithm | polskie.We_AesKeyAlgorithm), extractable: boolean, keyUsages: KeyUsage[]): Promise<CryptoKey>;
  rozpakujKlucz(format: KeyFormat, wrappedKey: BufferSource, unwrappingKey: CryptoKey, unwrapAlgorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaOaepParams | polskie.We_RsaOaepParams) | (AesCtrParams | polskie.We_AesCtrParams) | (AesCbcParams | polskie.We_AesCbcParams) | (AesGcmParams | polskie.We_AesGcmParams), unwrappedKeyAlgorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaHashedImportParams | polskie.We_RsaHashedImportParams) | (EcKeyImportParams | polskie.We_EcKeyImportParams) | (HmacImportParams | polskie.We_HmacImportParams) | (AesKeyAlgorithm | polskie.We_AesKeyAlgorithm), extractable: boolean, keyUsages: Iterable<KeyUsage>): Promise<CryptoKey>;
  // @tłumaczy verify
  zweryfikuj(algorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaPssParams | polskie.We_RsaPssParams) | (EcdsaParams | polskie.We_EcdsaParams), key: CryptoKey, signature: BufferSource, data: BufferSource): Promise<boolean>;
  // @tłumaczy wrapKey
  opakujKlucz(format: KeyFormat, key: CryptoKey, wrappingKey: CryptoKey, wrapAlgorithm: (AlgorithmIdentifier | polskie.We_Algorithm) | (RsaOaepParams | polskie.We_RsaOaepParams) | (AesCtrParams | polskie.We_AesCtrParams) | (AesCbcParams | polskie.We_AesCbcParams) | (AesGcmParams | polskie.We_AesGcmParams)): Promise<ArrayBuffer>;
}
interface Text {
  readonly całyTekst: Text['wholeText'];
  podzielTekst: Text['splitText'];
}
interface TextDecoder {
  // @tłumaczy decode
  zdekoduj(input?: AllowSharedBufferSource, options?: (TextDecodeOptions | polskie.We_TextDecodeOptions)): string;
}
interface TextDecoderCommon {
  readonly kodowanie: TextDecoderCommon['encoding'];
  readonly krytyczny: TextDecoderCommon['fatal'];
  readonly ignorujBOM: TextDecoderCommon['ignoreBOM'];
}
interface TextDecoderStream {
  readonly czytelny: TextDecoderStream['readable'];
  readonly zapisywalne: TextDecoderStream['writable'];
}
interface TextEncoder {
  zakoduj: TextEncoder['encode'];
  // @tłumaczy encodeInto
  zakodujDo(source: string, destination: Uint8Array<ArrayBufferLike>): (TextEncoderEncodeIntoResult & polskie.Wy_TextEncoderEncodeIntoResult);
}
interface TextEncoderCommon {
  readonly kodowanie: TextEncoderCommon['encoding'];
}
interface TextEncoderStream {
  readonly czytelny: TextEncoderStream['readable'];
  readonly zapisywalne: TextEncoderStream['writable'];
}
interface TextEvent {
  readonly zawartośćDanych: TextEvent['data'];
  zainicjujZdarzenieTekstowe: TextEvent['initTextEvent'];
}
interface TextMetrics {
  readonly faktycznyWznosRamki: TextMetrics['actualBoundingBoxAscent'];
  readonly faktyczneZejścieRamki: TextMetrics['actualBoundingBoxDescent'];
  readonly faktycznaLewaKrawędźRamki: TextMetrics['actualBoundingBoxLeft'];
  readonly faktycznaPrawaKrawędźRamki: TextMetrics['actualBoundingBoxRight'];
  readonly alfabetycznaLiniaBazowa: TextMetrics['alphabeticBaseline'];
  readonly wznosWysokościEm: TextMetrics['emHeightAscent'];
  readonly zejścieWysokościEm: TextMetrics['emHeightDescent'];
  readonly wznosRamkiCzcionki: TextMetrics['fontBoundingBoxAscent'];
  readonly zejścieRamkiCzcionki: TextMetrics['fontBoundingBoxDescent'];
  readonly wiszącaLiniaBazowa: TextMetrics['hangingBaseline'];
  readonly ideograficznaLiniaBazowa: TextMetrics['ideographicBaseline'];
  readonly szerokośćWłasna: TextMetrics['width'];
}
interface TextTrack {
  readonly aktywneNapisy: TextTrack['activeCues'];
  readonly napisy: TextTrack['cues'];
  readonly typRozsyłaniaŚcieżkiMetadanych: TextTrack['inBandMetadataTrackDispatchType'];
  readonly rodzaj: TextTrack['kind'];
  readonly etykieta: TextTrack['label'];
  readonly język: TextTrack['language'];
  tryb: TextTrack['mode'];
  przyZmianieNapisu: TextTrack['oncuechange'];
  dodajNapis: TextTrack['addCue'];
  usuńNapis: TextTrack['removeCue'];
}
interface TextTrackCue {
  czasKońcowy: TextTrackCue['endTime'];
  przyRozpoczęciuWyświetlania: TextTrackCue['onenter'];
  przyKońcuWyświetlania: TextTrackCue['onexit'];
  wstrzymajPrzyWyjściu: TextTrackCue['pauseOnExit'];
  czasPoczątkowy: TextTrackCue['startTime'];
  readonly ścieżkaMediów: TextTrackCue['track'];
}
interface TextTrackCueList {
  readonly rozmiar: TextTrackCueList['length'];
  pobierzNapisPoId: TextTrackCueList['getCueById'];
}
interface TextTrackList {
  readonly rozmiar: TextTrackList['length'];
  przyDodaniuŚcieżki: TextTrackList['onaddtrack'];
  przyZmianie: TextTrackList['onchange'];
  przyUsunięciuŚcieżki: TextTrackList['onremovetrack'];
  pobierzŚcieżkęPoId: TextTrackList['getTrackById'];
}
interface TimeRanges {
  readonly rozmiar: TimeRanges['length'];
  koniecZakresu: TimeRanges['end'];
  rozpocznij: TimeRanges['start'];
}
interface ToggleEvent {
  readonly nowyStan: ToggleEvent['newState'];
  readonly staryStan: ToggleEvent['oldState'];
}
interface Touch {
  readonly pozycjaX: Touch['clientX'];
  readonly pozycjaY: Touch['clientY'];
  readonly siła: Touch['force'];
  readonly identyfikator: Touch['identifier'];
  readonly pozycjaNaStronieX: Touch['pageX'];
  readonly pozycjaNaStronieY: Touch['pageY'];
  readonly promieńX: Touch['radiusX'];
  readonly promieńY: Touch['radiusY'];
  readonly kątObrotu: Touch['rotationAngle'];
  readonly pozycjaNaEkranieX: Touch['screenX'];
  readonly pozycjaNaEkranieY: Touch['screenY'];
  readonly cel: Touch['target'];
}
interface TouchEvent {
  readonly zAlt: TouchEvent['altKey'];
  readonly zmienioneDotknięcia: TouchEvent['changedTouches'];
  readonly zCtrl: TouchEvent['ctrlKey'];
  readonly zMeta: TouchEvent['metaKey'];
  readonly zShift: TouchEvent['shiftKey'];
  readonly dotknięciaCelu: TouchEvent['targetTouches'];
  readonly dotknięcia: TouchEvent['touches'];
}
interface TouchList {
  readonly rozmiar: TouchList['length'];
  elementNaPozycji: TouchList['item'];
}
interface TrackEvent {
  readonly ścieżkaMediów: TrackEvent['track'];
}
interface TransformStream<I = any, O = any> {
  readonly czytelny: TransformStream<I, O>['readable'];
  readonly zapisywalne: TransformStream<I, O>['writable'];
}
interface TransformStreamDefaultController<O = any> {
  readonly pożądanyRozmiar: TransformStreamDefaultController<O>['desiredSize'];
  dodajDoKolejki: TransformStreamDefaultController<O>['enqueue'];
  błąd: TransformStreamDefaultController<O>['error'];
  zakończDziałanie: TransformStreamDefaultController<O>['terminate'];
}
interface TransitionEvent {
  readonly upłyniętyCzas: TransitionEvent['elapsedTime'];
  readonly nazwaWłaściwości: TransitionEvent['propertyName'];
  readonly pseudoelement: TransitionEvent['pseudoElement'];
}
interface TreeWalker {
  bieżącyWęzeł: TreeWalker['currentNode'];
  readonly filtruj: TreeWalker['filter'];
  readonly korzeńWędrówki: TreeWalker['root'];
  readonly coPokazywać: TreeWalker['whatToShow'];
  pierwszyWęzeł: TreeWalker['firstChild'];
  ostatniWęzeł: TreeWalker['lastChild'];
  następnyWęzełWędrówki: TreeWalker['nextNode'];
  następnyWęzeł: TreeWalker['nextSibling'];
  rodzic: TreeWalker['parentNode'];
  poprzedniWęzełWędrówki: TreeWalker['previousNode'];
  poprzedniWęzeł: TreeWalker['previousSibling'];
}
interface UIEvent {
  readonly szczegół: UIEvent['detail'];
  readonly widok: UIEvent['view'];
  readonly któryKlawisz: UIEvent['which'];
  zainicjujZdarzenieUI: UIEvent['initUIEvent'];
}
interface UserActivation {
  readonly byłAktywny: UserActivation['hasBeenActive'];
  readonly czyAktywny: UserActivation['isActive'];
}
interface VTTCue {
  wyrównanie: VTTCue['align'];
  odcinek: VTTCue['line'];
  wyrównanieWiersza: VTTCue['lineAlign'];
  pozycja: VTTCue['position'];
  wyrównaniePozycji: VTTCue['positionAlign'];
  rozmiar: VTTCue['size'];
  przyciągajDoWierszy: VTTCue['snapToLines'];
  jakoTekst: VTTCue['text'];
  kierunekPionowy: VTTCue['vertical'];
  pobierzNapisJakoHTML: VTTCue['getCueAsHTML'];
}
interface VTTRegion {
  wiersze: VTTRegion['lines'];
  kotwicaRegionuX: VTTRegion['regionAnchorX'];
  kotwicaRegionuY: VTTRegion['regionAnchorY'];
  przewiń: VTTRegion['scroll'];
  kotwicaObszaruWidokuX: VTTRegion['viewportAnchorX'];
  kotwicaObszaruWidokuY: VTTRegion['viewportAnchorY'];
  szerokośćWłasna: VTTRegion['width'];
}
interface ValidityState {
  readonly błędneDaneWejściowe: ValidityState['badInput'];
  readonly błądNiestandardowy: ValidityState['customError'];
  readonly niezgodnyZWzorcem: ValidityState['patternMismatch'];
  readonly powyżejZakresu: ValidityState['rangeOverflow'];
  readonly poniżejZakresu: ValidityState['rangeUnderflow'];
  readonly niezgodnyZKrokiem: ValidityState['stepMismatch'];
  readonly zbytDługi: ValidityState['tooLong'];
  readonly zbytKrótki: ValidityState['tooShort'];
  readonly niezgodnyTyp: ValidityState['typeMismatch'];
  readonly poprawny: ValidityState['valid'];
  readonly brakWartości: ValidityState['valueMissing'];
}
interface VideoColorSpace {
  readonly pełnyZakres: VideoColorSpace['fullRange'];
  readonly macierz: VideoColorSpace['matrix'];
  readonly barwyPodstawowe: VideoColorSpace['primaries'];
  readonly przenieśWłasność: VideoColorSpace['transfer'];
  // @tłumaczy toJSON
  naJSON(): (VideoColorSpaceInit & polskie.Wy_VideoColorSpaceInit);
}
interface VideoDecoder {
  readonly rozmiarKolejkiDekodowania: VideoDecoder['decodeQueueSize'];
  przyZdjęciuZKolejki: VideoDecoder['ondequeue'];
  readonly stan: VideoDecoder['state'];
  zamknij: VideoDecoder['close'];
  // @tłumaczy configure
  skonfiguruj(config: (VideoDecoderConfig | polskie.We_VideoDecoderConfig)): void;
  zdekoduj: VideoDecoder['decode'];
  opróżnijKolejkęPoleceń: VideoDecoder['flush'];
  zresetuj: VideoDecoder['reset'];
}
interface VideoEncoder {
  readonly rozmiarKolejkiKodowania: VideoEncoder['encodeQueueSize'];
  przyZdjęciuZKolejki: VideoEncoder['ondequeue'];
  readonly stan: VideoEncoder['state'];
  zamknij: VideoEncoder['close'];
  // @tłumaczy configure
  skonfiguruj(config: (VideoEncoderConfig | polskie.We_VideoEncoderConfig)): void;
  // @tłumaczy encode
  zakoduj(frame: VideoFrame, options?: (VideoEncoderEncodeOptions | polskie.We_VideoEncoderEncodeOptions)): void;
  opróżnijKolejkęPoleceń: VideoEncoder['flush'];
  zresetuj: VideoEncoder['reset'];
}
interface VideoFrame {
  readonly zakodowanaWysokość: VideoFrame['codedHeight'];
  readonly zakodowanyProstokąt: VideoFrame['codedRect'];
  readonly zakodowanaSzerokość: VideoFrame['codedWidth'];
  readonly przestrzeńKolorów: VideoFrame['colorSpace'];
  readonly wysokośćWyświetlania: VideoFrame['displayHeight'];
  readonly szerokośćWyświetlania: VideoFrame['displayWidth'];
  readonly czasTrwania: VideoFrame['duration'];
  readonly sformatuj: VideoFrame['format'];
  readonly sygnaturaCzasowa: VideoFrame['timestamp'];
  readonly widocznyProstokąt: VideoFrame['visibleRect'];
  // @tłumaczy allocationSize
  rozmiarAlokacji(options?: (VideoFrameCopyToOptions | polskie.We_VideoFrameCopyToOptions)): number;
  klonuj: VideoFrame['clone'];
  zamknij: VideoFrame['close'];
  // @tłumaczy copyTo
  kopiujDo(destination: AllowSharedBufferSource, options?: (VideoFrameCopyToOptions | polskie.We_VideoFrameCopyToOptions)): Promise<(PlaneLayout & polskie.Wy_PlaneLayout)[]>;
}
interface VideoPlaybackQuality {
  readonly uszkodzoneKlatkiWideo: VideoPlaybackQuality['corruptedVideoFrames'];
  readonly czasUtworzenia: VideoPlaybackQuality['creationTime'];
  readonly pominięteKlatkiWideo: VideoPlaybackQuality['droppedVideoFrames'];
  readonly wszystkieKlatkiWideo: VideoPlaybackQuality['totalVideoFrames'];
}
interface ViewTransition {
  readonly ukończono: ViewTransition['finished'];
  readonly gotowość: ViewTransition['ready'];
  typy: ViewTransition['types'];
  readonly zwrotnaAktualizacjiZakończona: ViewTransition['updateCallbackDone'];
  pomińPrzejście: ViewTransition['skipTransition'];
}
interface ViewTransitionTypeSet {
  dlaKażdego: ViewTransitionTypeSet['forEach'];
}
interface VisualViewport {
  readonly wysokośćWłasna: VisualViewport['height'];
  readonly przesunięcieOdLewej: VisualViewport['offsetLeft'];
  readonly przesunięcieOdGóry: VisualViewport['offsetTop'];
  przyZmianieRozmiaru: VisualViewport['onresize'];
  przyPrzewijaniu: VisualViewport['onscroll'];
  readonly lewaKrawędźStrony: VisualViewport['pageLeft'];
  readonly górnaKrawędźStrony: VisualViewport['pageTop'];
  readonly skala: VisualViewport['scale'];
  readonly szerokośćWłasna: VisualViewport['width'];
}
interface WakeLock {
  żądanie: WakeLock['request'];
}
interface WakeLockSentinel {
  przyZwolnieniuBlokady: WakeLockSentinel['onrelease'];
  readonly zwolniona: WakeLockSentinel['released'];
  readonly rodzajZdarzenia: WakeLockSentinel['type'];
  zwolnijBlokadę: WakeLockSentinel['release'];
}
interface WaveShaperNode {
  krzywa: WaveShaperNode['curve'];
  nadpróbkowanie: WaveShaperNode['oversample'];
}
interface WebGL2RenderingContextBase {
  rozpocznijZapytanie: WebGL2RenderingContextBase['beginQuery'];
  rozpocznijSprzężenieTransformacji: WebGL2RenderingContextBase['beginTransformFeedback'];
  dowiążBazęBufora: WebGL2RenderingContextBase['bindBufferBase'];
  dowiążZakresBufora: WebGL2RenderingContextBase['bindBufferRange'];
  dowiążPróbnik: WebGL2RenderingContextBase['bindSampler'];
  dowiążSprzężenieTransformacji: WebGL2RenderingContextBase['bindTransformFeedback'];
  dowiążTablicęWierzchołków: WebGL2RenderingContextBase['bindVertexArray'];
  przekopiujBuforRamki: WebGL2RenderingContextBase['blitFramebuffer'];
  wyczyśćBuforfi: WebGL2RenderingContextBase['clearBufferfi'];
  wyczyśćBuforfv: WebGL2RenderingContextBase['clearBufferfv'];
  wyczyśćBuforiv: WebGL2RenderingContextBase['clearBufferiv'];
  wyczyśćBuforuiv: WebGL2RenderingContextBase['clearBufferuiv'];
  czekajNaSynchronizacjęKlienta: WebGL2RenderingContextBase['clientWaitSync'];
  załadujSkompresowanyObrazTekstury3D: WebGL2RenderingContextBase['compressedTexImage3D'];
  załadujSkompresowanyPodobrazTekstury3D: WebGL2RenderingContextBase['compressedTexSubImage3D'];
  kopiujCzęśćDanychBufora: WebGL2RenderingContextBase['copyBufferSubData'];
  kopiujPodobrazTekstury3D: WebGL2RenderingContextBase['copyTexSubImage3D'];
  utwórzZapytanie: WebGL2RenderingContextBase['createQuery'];
  utwórzPróbnik: WebGL2RenderingContextBase['createSampler'];
  utwórzSprzężenieTransformacji: WebGL2RenderingContextBase['createTransformFeedback'];
  utwórzTablicęWierzchołków: WebGL2RenderingContextBase['createVertexArray'];
  skasujZapytanie: WebGL2RenderingContextBase['deleteQuery'];
  skasujPróbnik: WebGL2RenderingContextBase['deleteSampler'];
  skasujSynchronizację: WebGL2RenderingContextBase['deleteSync'];
  skasujSprzężenieTransformacji: WebGL2RenderingContextBase['deleteTransformFeedback'];
  skasujTablicęWierzchołków: WebGL2RenderingContextBase['deleteVertexArray'];
  rysujTabliceInstancjami: WebGL2RenderingContextBase['drawArraysInstanced'];
  rysujDoBuforów: WebGL2RenderingContextBase['drawBuffers'];
  rysujElementyInstancjami: WebGL2RenderingContextBase['drawElementsInstanced'];
  rysujZakresElementów: WebGL2RenderingContextBase['drawRangeElements'];
  zakończZapytanie: WebGL2RenderingContextBase['endQuery'];
  zakończSprzężenieTransformacji: WebGL2RenderingContextBase['endTransformFeedback'];
  synchronizacjaOgrodzeniem: WebGL2RenderingContextBase['fenceSync'];
  podłączWarstwęTekstury: WebGL2RenderingContextBase['framebufferTextureLayer'];
  pobierzNazwęAktywnegoBlokuUniformów: WebGL2RenderingContextBase['getActiveUniformBlockName'];
  pobierzParametrAktywnegoBlokuUniformów: WebGL2RenderingContextBase['getActiveUniformBlockParameter'];
  pobierzAktywneUniformy: WebGL2RenderingContextBase['getActiveUniforms'];
  pobierzCzęśćDanychBufora: WebGL2RenderingContextBase['getBufferSubData'];
  pobierzLokalizacjęDanychFragmentu: WebGL2RenderingContextBase['getFragDataLocation'];
  pobierzParametrIndeksowany: WebGL2RenderingContextBase['getIndexedParameter'];
  pobierzParametrFormatuWewnętrznego: WebGL2RenderingContextBase['getInternalformatParameter'];
  pobierzZapytanie: WebGL2RenderingContextBase['getQuery'];
  pobierzParametrZapytania: WebGL2RenderingContextBase['getQueryParameter'];
  pobierzParametrPróbnika: WebGL2RenderingContextBase['getSamplerParameter'];
  pobierzParametrSynchronizacji: WebGL2RenderingContextBase['getSyncParameter'];
  pobierzZmiennąSprzężeniaTransformacji: WebGL2RenderingContextBase['getTransformFeedbackVarying'];
  pobierzIndeksBlokuUniformów: WebGL2RenderingContextBase['getUniformBlockIndex'];
  pobierzIndeksyUniformów: WebGL2RenderingContextBase['getUniformIndices'];
  unieważnijBuforRamki: WebGL2RenderingContextBase['invalidateFramebuffer'];
  unieważnijCzęśćBuforaRamki: WebGL2RenderingContextBase['invalidateSubFramebuffer'];
  czyZapytanie: WebGL2RenderingContextBase['isQuery'];
  czyPróbnik: WebGL2RenderingContextBase['isSampler'];
  czySynchronizacja: WebGL2RenderingContextBase['isSync'];
  czySprzężenieTransformacji: WebGL2RenderingContextBase['isTransformFeedback'];
  czyTablicaWierzchołków: WebGL2RenderingContextBase['isVertexArray'];
  wstrzymajSprzężenieTransformacji: WebGL2RenderingContextBase['pauseTransformFeedback'];
  wybierzBuforOdczytu: WebGL2RenderingContextBase['readBuffer'];
  przydzielPamięćWielopróbkowąBuforaRenderowania: WebGL2RenderingContextBase['renderbufferStorageMultisample'];
  wznówSprzężenieTransformacji: WebGL2RenderingContextBase['resumeTransformFeedback'];
  ustawZmiennoprzecinkowyParametrPróbnika: WebGL2RenderingContextBase['samplerParameterf'];
  ustawCałkowityParametrPróbnika: WebGL2RenderingContextBase['samplerParameteri'];
  załadujObrazTekstury3D: WebGL2RenderingContextBase['texImage3D'];
  przydzielPamięćTekstury2D: WebGL2RenderingContextBase['texStorage2D'];
  przydzielPamięćTekstury3D: WebGL2RenderingContextBase['texStorage3D'];
  załadujPodobrazTekstury3D: WebGL2RenderingContextBase['texSubImage3D'];
  ustawZmienneSprzężeniaTransformacji: WebGL2RenderingContextBase['transformFeedbackVaryings'];
  ustawUniform1ui: WebGL2RenderingContextBase['uniform1ui'];
  ustawUniform1uiv: WebGL2RenderingContextBase['uniform1uiv'];
  ustawUniform2ui: WebGL2RenderingContextBase['uniform2ui'];
  ustawUniform2uiv: WebGL2RenderingContextBase['uniform2uiv'];
  ustawUniform3ui: WebGL2RenderingContextBase['uniform3ui'];
  ustawUniform3uiv: WebGL2RenderingContextBase['uniform3uiv'];
  ustawUniform4ui: WebGL2RenderingContextBase['uniform4ui'];
  ustawUniform4uiv: WebGL2RenderingContextBase['uniform4uiv'];
  przypiszDowiązanieBlokuUniformów: WebGL2RenderingContextBase['uniformBlockBinding'];
  ustawUniformMacierz2x3fv: WebGL2RenderingContextBase['uniformMatrix2x3fv'];
  ustawUniformMacierz2x4fv: WebGL2RenderingContextBase['uniformMatrix2x4fv'];
  ustawUniformMacierz3x2fv: WebGL2RenderingContextBase['uniformMatrix3x2fv'];
  ustawUniformMacierz3x4fv: WebGL2RenderingContextBase['uniformMatrix3x4fv'];
  ustawUniformMacierz4x2fv: WebGL2RenderingContextBase['uniformMatrix4x2fv'];
  ustawUniformMacierz4x3fv: WebGL2RenderingContextBase['uniformMatrix4x3fv'];
  ustawDzielnikAtrybutuWierzchołka: WebGL2RenderingContextBase['vertexAttribDivisor'];
  ustawAtrybutWierzchołkaI4i: WebGL2RenderingContextBase['vertexAttribI4i'];
  ustawAtrybutWierzchołkaI4iv: WebGL2RenderingContextBase['vertexAttribI4iv'];
  ustawAtrybutWierzchołkaI4ui: WebGL2RenderingContextBase['vertexAttribI4ui'];
  ustawAtrybutWierzchołkaI4uiv: WebGL2RenderingContextBase['vertexAttribI4uiv'];
  ustawWskaźnikCałkowitegoAtrybutuWierzchołka: WebGL2RenderingContextBase['vertexAttribIPointer'];
  czekajNaSynchronizację: WebGL2RenderingContextBase['waitSync'];
  readonly BUFOR_ODCZYTU: WebGL2RenderingContextBase['READ_BUFFER'];
  readonly DŁUGOŚĆ_WIERSZA_ROZPAKOWYWANIA: WebGL2RenderingContextBase['UNPACK_ROW_LENGTH'];
  readonly POMIJANE_WIERSZE_ROZPAKOWYWANIA: WebGL2RenderingContextBase['UNPACK_SKIP_ROWS'];
  readonly POMIJANE_PIKSELE_ROZPAKOWYWANIA: WebGL2RenderingContextBase['UNPACK_SKIP_PIXELS'];
  readonly DŁUGOŚĆ_WIERSZA_PAKOWANIA: WebGL2RenderingContextBase['PACK_ROW_LENGTH'];
  readonly POMIJANE_WIERSZE_PAKOWANIA: WebGL2RenderingContextBase['PACK_SKIP_ROWS'];
  readonly POMIJANE_PIKSELE_PAKOWANIA: WebGL2RenderingContextBase['PACK_SKIP_PIXELS'];
  readonly KOLOR: WebGL2RenderingContextBase['COLOR'];
  readonly GŁĘBIA: WebGL2RenderingContextBase['DEPTH'];
  readonly SZABLON: WebGL2RenderingContextBase['STENCIL'];
  readonly CZERWONY: WebGL2RenderingContextBase['RED'];
  readonly DOWIĄZANIE_TEKSTURY_3D: WebGL2RenderingContextBase['TEXTURE_BINDING_3D'];
  readonly POMIJANE_OBRAZY_ROZPAKOWYWANIA: WebGL2RenderingContextBase['UNPACK_SKIP_IMAGES'];
  readonly WYSOKOŚĆ_OBRAZU_ROZPAKOWYWANIA: WebGL2RenderingContextBase['UNPACK_IMAGE_HEIGHT'];
  readonly TEKSTURA_3D: WebGL2RenderingContextBase['TEXTURE_3D'];
  readonly ZAWIJANIE_TEKSTURY_R: WebGL2RenderingContextBase['TEXTURE_WRAP_R'];
  readonly MAKS_ROZMIAR_TEKSTURY_3D: WebGL2RenderingContextBase['MAX_3D_TEXTURE_SIZE'];
  readonly CAŁKOWITA_BEZ_ZNAKU_2_10_10_10_ODWR: WebGL2RenderingContextBase['UNSIGNED_INT_2_10_10_10_REV'];
  readonly MAKS_WIERZCHOŁKI_ELEMENTÓW: WebGL2RenderingContextBase['MAX_ELEMENTS_VERTICES'];
  readonly MAKS_INDEKSY_ELEMENTÓW: WebGL2RenderingContextBase['MAX_ELEMENTS_INDICES'];
  readonly MIN_SZCZEGÓŁOWOŚĆ_TEKSTURY: WebGL2RenderingContextBase['TEXTURE_MIN_LOD'];
  readonly MAKS_SZCZEGÓŁOWOŚĆ_TEKSTURY: WebGL2RenderingContextBase['TEXTURE_MAX_LOD'];
  readonly POZIOM_BAZOWY_TEKSTURY: WebGL2RenderingContextBase['TEXTURE_BASE_LEVEL'];
  readonly MAKS_POZIOM_TEKSTURY: WebGL2RenderingContextBase['TEXTURE_MAX_LEVEL'];
  readonly MINIMUM: WebGL2RenderingContextBase['MIN'];
  readonly MAKSIMUM: WebGL2RenderingContextBase['MAX'];
  readonly SKŁADOWA_GŁĘBI24: WebGL2RenderingContextBase['DEPTH_COMPONENT24'];
  readonly MAKS_PRZESUNIĘCIE_POZIOMU_SZCZEGÓŁOWOŚCI_TEKSTURY: WebGL2RenderingContextBase['MAX_TEXTURE_LOD_BIAS'];
  readonly TRYB_PORÓWNANIA_TEKSTURY: WebGL2RenderingContextBase['TEXTURE_COMPARE_MODE'];
  readonly FUNKCJA_PORÓWNANIA_TEKSTURY: WebGL2RenderingContextBase['TEXTURE_COMPARE_FUNC'];
  readonly BIEŻĄCE_ZAPYTANIE: WebGL2RenderingContextBase['CURRENT_QUERY'];
  readonly WYNIK_ZAPYTANIA: WebGL2RenderingContextBase['QUERY_RESULT'];
  readonly WYNIK_ZAPYTANIA_DOSTĘPNY: WebGL2RenderingContextBase['QUERY_RESULT_AVAILABLE'];
  readonly STRUMIENIOWY_ODCZYT: WebGL2RenderingContextBase['STREAM_READ'];
  readonly STRUMIENIOWE_KOPIOWANIE: WebGL2RenderingContextBase['STREAM_COPY'];
  readonly STATYCZNY_ODCZYT: WebGL2RenderingContextBase['STATIC_READ'];
  readonly STATYCZNE_KOPIOWANIE: WebGL2RenderingContextBase['STATIC_COPY'];
  readonly DYNAMICZNY_ODCZYT: WebGL2RenderingContextBase['DYNAMIC_READ'];
  readonly DYNAMICZNE_KOPIOWANIE: WebGL2RenderingContextBase['DYNAMIC_COPY'];
  readonly MAKS_BUFORY_RYSOWANIA: WebGL2RenderingContextBase['MAX_DRAW_BUFFERS'];
  readonly BUFOR_RYSOWANIA0: WebGL2RenderingContextBase['DRAW_BUFFER0'];
  readonly BUFOR_RYSOWANIA1: WebGL2RenderingContextBase['DRAW_BUFFER1'];
  readonly BUFOR_RYSOWANIA2: WebGL2RenderingContextBase['DRAW_BUFFER2'];
  readonly BUFOR_RYSOWANIA3: WebGL2RenderingContextBase['DRAW_BUFFER3'];
  readonly BUFOR_RYSOWANIA4: WebGL2RenderingContextBase['DRAW_BUFFER4'];
  readonly BUFOR_RYSOWANIA5: WebGL2RenderingContextBase['DRAW_BUFFER5'];
  readonly BUFOR_RYSOWANIA6: WebGL2RenderingContextBase['DRAW_BUFFER6'];
  readonly BUFOR_RYSOWANIA7: WebGL2RenderingContextBase['DRAW_BUFFER7'];
  readonly BUFOR_RYSOWANIA8: WebGL2RenderingContextBase['DRAW_BUFFER8'];
  readonly BUFOR_RYSOWANIA9: WebGL2RenderingContextBase['DRAW_BUFFER9'];
  readonly BUFOR_RYSOWANIA10: WebGL2RenderingContextBase['DRAW_BUFFER10'];
  readonly BUFOR_RYSOWANIA11: WebGL2RenderingContextBase['DRAW_BUFFER11'];
  readonly BUFOR_RYSOWANIA12: WebGL2RenderingContextBase['DRAW_BUFFER12'];
  readonly BUFOR_RYSOWANIA13: WebGL2RenderingContextBase['DRAW_BUFFER13'];
  readonly BUFOR_RYSOWANIA14: WebGL2RenderingContextBase['DRAW_BUFFER14'];
  readonly BUFOR_RYSOWANIA15: WebGL2RenderingContextBase['DRAW_BUFFER15'];
  readonly MAKS_SKŁADOWE_UNIFORMÓW_FRAGMENTÓW: WebGL2RenderingContextBase['MAX_FRAGMENT_UNIFORM_COMPONENTS'];
  readonly MAKS_SKŁADOWE_UNIFORMÓW_WIERZCHOŁKÓW: WebGL2RenderingContextBase['MAX_VERTEX_UNIFORM_COMPONENTS'];
  readonly PRÓBNIK_3D: WebGL2RenderingContextBase['SAMPLER_3D'];
  readonly PRÓBNIK_CIENIA_2D: WebGL2RenderingContextBase['SAMPLER_2D_SHADOW'];
  readonly WSKAZÓWKA_POCHODNYCH_SHADERA_FRAGMENTÓW: WebGL2RenderingContextBase['FRAGMENT_SHADER_DERIVATIVE_HINT'];
  readonly BUFOR_PAKOWANIA_PIKSELI: WebGL2RenderingContextBase['PIXEL_PACK_BUFFER'];
  readonly BUFOR_ROZPAKOWYWANIA_PIKSELI: WebGL2RenderingContextBase['PIXEL_UNPACK_BUFFER'];
  readonly DOWIĄZANIE_BUFORA_PAKOWANIA_PIKSELI: WebGL2RenderingContextBase['PIXEL_PACK_BUFFER_BINDING'];
  readonly DOWIĄZANIE_BUFORA_ROZPAKOWYWANIA_PIKSELI: WebGL2RenderingContextBase['PIXEL_UNPACK_BUFFER_BINDING'];
  readonly MACIERZ_ZMIENNOPRZECINKOWA2x3: WebGL2RenderingContextBase['FLOAT_MAT2x3'];
  readonly MACIERZ_ZMIENNOPRZECINKOWA2x4: WebGL2RenderingContextBase['FLOAT_MAT2x4'];
  readonly MACIERZ_ZMIENNOPRZECINKOWA3x2: WebGL2RenderingContextBase['FLOAT_MAT3x2'];
  readonly MACIERZ_ZMIENNOPRZECINKOWA3x4: WebGL2RenderingContextBase['FLOAT_MAT3x4'];
  readonly MACIERZ_ZMIENNOPRZECINKOWA4x2: WebGL2RenderingContextBase['FLOAT_MAT4x2'];
  readonly MACIERZ_ZMIENNOPRZECINKOWA4x3: WebGL2RenderingContextBase['FLOAT_MAT4x3'];
  readonly SRGB8_ALFA8: WebGL2RenderingContextBase['SRGB8_ALPHA8'];
  readonly PORÓWNAJ_ODNIESIENIE_Z_TEKSTURĄ: WebGL2RenderingContextBase['COMPARE_REF_TO_TEXTURE'];
  readonly TABLICA_ATRYBUTU_WIERZCHOŁKA_CAŁKOWITA: WebGL2RenderingContextBase['VERTEX_ATTRIB_ARRAY_INTEGER'];
  readonly MAKS_WARSTWY_TEKSTURY_TABLICOWEJ: WebGL2RenderingContextBase['MAX_ARRAY_TEXTURE_LAYERS'];
  readonly MIN_PRZESUNIĘCIE_TEKSELA_PROGRAMU: WebGL2RenderingContextBase['MIN_PROGRAM_TEXEL_OFFSET'];
  readonly MAKS_PRZESUNIĘCIE_TEKSELA_PROGRAMU: WebGL2RenderingContextBase['MAX_PROGRAM_TEXEL_OFFSET'];
  readonly MAKS_SKŁADOWE_ZMIENNYCH_INTERPOLOWANYCH: WebGL2RenderingContextBase['MAX_VARYING_COMPONENTS'];
  readonly TABLICA_TEKSTUR_2D: WebGL2RenderingContextBase['TEXTURE_2D_ARRAY'];
  readonly DOWIĄZANIE_TABLICY_TEKSTUR_2D: WebGL2RenderingContextBase['TEXTURE_BINDING_2D_ARRAY'];
  readonly CAŁKOWITA_BEZ_ZNAKU_10F_11F_11F_ODWR: WebGL2RenderingContextBase['UNSIGNED_INT_10F_11F_11F_REV'];
  readonly CAŁKOWITA_BEZ_ZNAKU_5_9_9_9_ODWR: WebGL2RenderingContextBase['UNSIGNED_INT_5_9_9_9_REV'];
  readonly TRYB_BUFORA_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_BUFFER_MODE'];
  readonly MAKS_OSOBNE_SKŁADOWE_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['MAX_TRANSFORM_FEEDBACK_SEPARATE_COMPONENTS'];
  readonly ZMIENNE_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_VARYINGS'];
  readonly POCZĄTEK_BUFORA_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_BUFFER_START'];
  readonly ROZMIAR_BUFORA_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_BUFFER_SIZE'];
  readonly ZAPISANE_PRYMITYWY_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN'];
  readonly ODRZUCANIE_RASTERYZACJI: WebGL2RenderingContextBase['RASTERIZER_DISCARD'];
  readonly MAKS_PRZEPLECIONE_SKŁADOWE_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS'];
  readonly MAKS_OSOBNE_ATRYBUTY_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS'];
  readonly PRZEPLECIONE_ATRYBUTY: WebGL2RenderingContextBase['INTERLEAVED_ATTRIBS'];
  readonly OSOBNE_ATRYBUTY: WebGL2RenderingContextBase['SEPARATE_ATTRIBS'];
  readonly BUFOR_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_BUFFER'];
  readonly DOWIĄZANIE_BUFORA_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_BUFFER_BINDING'];
  readonly CZERWONY_CAŁKOWITY: WebGL2RenderingContextBase['RED_INTEGER'];
  readonly RGB_CAŁKOWITY: WebGL2RenderingContextBase['RGB_INTEGER'];
  readonly RGBA_CAŁKOWITY: WebGL2RenderingContextBase['RGBA_INTEGER'];
  readonly PRÓBNIK_TABLICY_2D: WebGL2RenderingContextBase['SAMPLER_2D_ARRAY'];
  readonly PRÓBNIK_CIENIA_TABLICY_2D: WebGL2RenderingContextBase['SAMPLER_2D_ARRAY_SHADOW'];
  readonly PRÓBNIK_CIENIA_SZEŚCIENNY: WebGL2RenderingContextBase['SAMPLER_CUBE_SHADOW'];
  readonly WEKTOR_CAŁKOWITY_BEZ_ZNAKU2: WebGL2RenderingContextBase['UNSIGNED_INT_VEC2'];
  readonly WEKTOR_CAŁKOWITY_BEZ_ZNAKU3: WebGL2RenderingContextBase['UNSIGNED_INT_VEC3'];
  readonly WEKTOR_CAŁKOWITY_BEZ_ZNAKU4: WebGL2RenderingContextBase['UNSIGNED_INT_VEC4'];
  readonly PRÓBNIK_CAŁKOWITY_2D: WebGL2RenderingContextBase['INT_SAMPLER_2D'];
  readonly PRÓBNIK_CAŁKOWITY_3D: WebGL2RenderingContextBase['INT_SAMPLER_3D'];
  readonly PRÓBNIK_CAŁKOWITY_SZEŚCIENNY: WebGL2RenderingContextBase['INT_SAMPLER_CUBE'];
  readonly PRÓBNIK_CAŁKOWITY_TABLICY_2D: WebGL2RenderingContextBase['INT_SAMPLER_2D_ARRAY'];
  readonly PRÓBNIK_CAŁKOWITY_BEZ_ZNAKU_2D: WebGL2RenderingContextBase['UNSIGNED_INT_SAMPLER_2D'];
  readonly PRÓBNIK_CAŁKOWITY_BEZ_ZNAKU_3D: WebGL2RenderingContextBase['UNSIGNED_INT_SAMPLER_3D'];
  readonly PRÓBNIK_CAŁKOWITY_BEZ_ZNAKU_SZEŚCIENNY: WebGL2RenderingContextBase['UNSIGNED_INT_SAMPLER_CUBE'];
  readonly PRÓBNIK_CAŁKOWITY_BEZ_ZNAKU_TABLICY_2D: WebGL2RenderingContextBase['UNSIGNED_INT_SAMPLER_2D_ARRAY'];
  readonly SKŁADOWA_GŁĘBI32F: WebGL2RenderingContextBase['DEPTH_COMPONENT32F'];
  readonly GŁĘBIA32F_SZABLON8: WebGL2RenderingContextBase['DEPTH32F_STENCIL8'];
  readonly ZMIENNOPRZECINKOWY_32_CAŁKOWITY_BEZ_ZNAKU_24_8_ODWR: WebGL2RenderingContextBase['FLOAT_32_UNSIGNED_INT_24_8_REV'];
  readonly KODOWANIE_KOLORU_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING'];
  readonly TYP_SKŁADOWYCH_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE'];
  readonly ROZMIAR_CZERWONEGO_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_ATTACHMENT_RED_SIZE'];
  readonly ROZMIAR_ZIELONEGO_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_ATTACHMENT_GREEN_SIZE'];
  readonly ROZMIAR_NIEBIESKIEGO_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_ATTACHMENT_BLUE_SIZE'];
  readonly ROZMIAR_ALFY_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE'];
  readonly ROZMIAR_GŁĘBI_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE'];
  readonly ROZMIAR_SZABLONU_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE'];
  readonly BUFOR_RAMKI_DOMYŚLNY: WebGL2RenderingContextBase['FRAMEBUFFER_DEFAULT'];
  readonly CAŁKOWITA_BEZ_ZNAKU_24_8: WebGL2RenderingContextBase['UNSIGNED_INT_24_8'];
  readonly GŁĘBIA24_SZABLON8: WebGL2RenderingContextBase['DEPTH24_STENCIL8'];
  readonly ZNORMALIZOWANE_BEZ_ZNAKU: WebGL2RenderingContextBase['UNSIGNED_NORMALIZED'];
  readonly DOWIĄZANIE_BUFORA_RAMKI_RYSOWANIA: WebGL2RenderingContextBase['DRAW_FRAMEBUFFER_BINDING'];
  readonly BUFOR_RAMKI_ODCZYTU: WebGL2RenderingContextBase['READ_FRAMEBUFFER'];
  readonly BUFOR_RAMKI_RYSOWANIA: WebGL2RenderingContextBase['DRAW_FRAMEBUFFER'];
  readonly DOWIĄZANIE_BUFORA_RAMKI_ODCZYTU: WebGL2RenderingContextBase['READ_FRAMEBUFFER_BINDING'];
  readonly PRÓBKI_BUFORA_RENDEROWANIA: WebGL2RenderingContextBase['RENDERBUFFER_SAMPLES'];
  readonly WARSTWA_TEKSTURY_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER'];
  readonly MAKS_ZAŁĄCZNIKI_KOLORU: WebGL2RenderingContextBase['MAX_COLOR_ATTACHMENTS'];
  readonly ZAŁĄCZNIK_KOLORU1: WebGL2RenderingContextBase['COLOR_ATTACHMENT1'];
  readonly ZAŁĄCZNIK_KOLORU2: WebGL2RenderingContextBase['COLOR_ATTACHMENT2'];
  readonly ZAŁĄCZNIK_KOLORU3: WebGL2RenderingContextBase['COLOR_ATTACHMENT3'];
  readonly ZAŁĄCZNIK_KOLORU4: WebGL2RenderingContextBase['COLOR_ATTACHMENT4'];
  readonly ZAŁĄCZNIK_KOLORU5: WebGL2RenderingContextBase['COLOR_ATTACHMENT5'];
  readonly ZAŁĄCZNIK_KOLORU6: WebGL2RenderingContextBase['COLOR_ATTACHMENT6'];
  readonly ZAŁĄCZNIK_KOLORU7: WebGL2RenderingContextBase['COLOR_ATTACHMENT7'];
  readonly ZAŁĄCZNIK_KOLORU8: WebGL2RenderingContextBase['COLOR_ATTACHMENT8'];
  readonly ZAŁĄCZNIK_KOLORU9: WebGL2RenderingContextBase['COLOR_ATTACHMENT9'];
  readonly ZAŁĄCZNIK_KOLORU10: WebGL2RenderingContextBase['COLOR_ATTACHMENT10'];
  readonly ZAŁĄCZNIK_KOLORU11: WebGL2RenderingContextBase['COLOR_ATTACHMENT11'];
  readonly ZAŁĄCZNIK_KOLORU12: WebGL2RenderingContextBase['COLOR_ATTACHMENT12'];
  readonly ZAŁĄCZNIK_KOLORU13: WebGL2RenderingContextBase['COLOR_ATTACHMENT13'];
  readonly ZAŁĄCZNIK_KOLORU14: WebGL2RenderingContextBase['COLOR_ATTACHMENT14'];
  readonly ZAŁĄCZNIK_KOLORU15: WebGL2RenderingContextBase['COLOR_ATTACHMENT15'];
  readonly NIEKOMPLETNE_WIELOPRÓBKOWANIE_BUFORA_RAMKI: WebGL2RenderingContextBase['FRAMEBUFFER_INCOMPLETE_MULTISAMPLE'];
  readonly MAKS_PRÓBKI: WebGL2RenderingContextBase['MAX_SAMPLES'];
  readonly ZMIENNOPRZECINKOWY_POŁÓWKOWY: WebGL2RenderingContextBase['HALF_FLOAT'];
  readonly RG_CAŁKOWITY: WebGL2RenderingContextBase['RG_INTEGER'];
  readonly DOWIĄZANIE_TABLICY_WIERZCHOŁKÓW: WebGL2RenderingContextBase['VERTEX_ARRAY_BINDING'];
  readonly ZNORMALIZOWANE_ZE_ZNAKIEM: WebGL2RenderingContextBase['SIGNED_NORMALIZED'];
  readonly BUFOR_ODCZYTU_KOPII: WebGL2RenderingContextBase['COPY_READ_BUFFER'];
  readonly BUFOR_ZAPISU_KOPII: WebGL2RenderingContextBase['COPY_WRITE_BUFFER'];
  readonly DOWIĄZANIE_BUFORA_ODCZYTU_KOPII: WebGL2RenderingContextBase['COPY_READ_BUFFER_BINDING'];
  readonly DOWIĄZANIE_BUFORA_ZAPISU_KOPII: WebGL2RenderingContextBase['COPY_WRITE_BUFFER_BINDING'];
  readonly BUFOR_UNIFORMÓW: WebGL2RenderingContextBase['UNIFORM_BUFFER'];
  readonly DOWIĄZANIE_BUFORA_UNIFORMÓW: WebGL2RenderingContextBase['UNIFORM_BUFFER_BINDING'];
  readonly POCZĄTEK_BUFORA_UNIFORMÓW: WebGL2RenderingContextBase['UNIFORM_BUFFER_START'];
  readonly ROZMIAR_BUFORA_UNIFORMÓW: WebGL2RenderingContextBase['UNIFORM_BUFFER_SIZE'];
  readonly MAKS_BLOKI_UNIFORMÓW_WIERZCHOŁKÓW: WebGL2RenderingContextBase['MAX_VERTEX_UNIFORM_BLOCKS'];
  readonly MAKS_BLOKI_UNIFORMÓW_FRAGMENTÓW: WebGL2RenderingContextBase['MAX_FRAGMENT_UNIFORM_BLOCKS'];
  readonly MAKS_ŁĄCZNE_BLOKI_UNIFORMÓW: WebGL2RenderingContextBase['MAX_COMBINED_UNIFORM_BLOCKS'];
  readonly MAKS_DOWIĄZANIA_BUFORÓW_UNIFORMÓW: WebGL2RenderingContextBase['MAX_UNIFORM_BUFFER_BINDINGS'];
  readonly MAKS_ROZMIAR_BLOKU_UNIFORMÓW: WebGL2RenderingContextBase['MAX_UNIFORM_BLOCK_SIZE'];
  readonly MAKS_ŁĄCZNE_SKŁADOWE_UNIFORMÓW_WIERZCHOŁKÓW: WebGL2RenderingContextBase['MAX_COMBINED_VERTEX_UNIFORM_COMPONENTS'];
  readonly MAKS_ŁĄCZNE_SKŁADOWE_UNIFORMÓW_FRAGMENTÓW: WebGL2RenderingContextBase['MAX_COMBINED_FRAGMENT_UNIFORM_COMPONENTS'];
  readonly WYRÓWNANIE_PRZESUNIĘCIA_BUFORA_UNIFORMÓW: WebGL2RenderingContextBase['UNIFORM_BUFFER_OFFSET_ALIGNMENT'];
  readonly AKTYWNE_BLOKI_UNIFORMÓW: WebGL2RenderingContextBase['ACTIVE_UNIFORM_BLOCKS'];
  readonly TYP_UNIFORMU: WebGL2RenderingContextBase['UNIFORM_TYPE'];
  readonly ROZMIAR_UNIFORMU: WebGL2RenderingContextBase['UNIFORM_SIZE'];
  readonly INDEKS_BLOKU_UNIFORMÓW: WebGL2RenderingContextBase['UNIFORM_BLOCK_INDEX'];
  readonly PRZESUNIĘCIE_UNIFORMU: WebGL2RenderingContextBase['UNIFORM_OFFSET'];
  readonly SKOK_TABLICY_UNIFORMU: WebGL2RenderingContextBase['UNIFORM_ARRAY_STRIDE'];
  readonly SKOK_MACIERZY_UNIFORMU: WebGL2RenderingContextBase['UNIFORM_MATRIX_STRIDE'];
  readonly UNIFORM_WIERSZOWY: WebGL2RenderingContextBase['UNIFORM_IS_ROW_MAJOR'];
  readonly DOWIĄZANIE_BLOKU_UNIFORMÓW: WebGL2RenderingContextBase['UNIFORM_BLOCK_BINDING'];
  readonly ROZMIAR_DANYCH_BLOKU_UNIFORMÓW: WebGL2RenderingContextBase['UNIFORM_BLOCK_DATA_SIZE'];
  readonly AKTYWNE_UNIFORMY_BLOKU: WebGL2RenderingContextBase['UNIFORM_BLOCK_ACTIVE_UNIFORMS'];
  readonly INDEKSY_AKTYWNYCH_UNIFORMÓW_BLOKU: WebGL2RenderingContextBase['UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES'];
  readonly BLOK_UNIFORMÓW_UŻYWANY_PRZEZ_SHADER_WIERZCHOŁKÓW: WebGL2RenderingContextBase['UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER'];
  readonly BLOK_UNIFORMÓW_UŻYWANY_PRZEZ_SHADER_FRAGMENTÓW: WebGL2RenderingContextBase['UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER'];
  readonly NIEPOPRAWNY_INDEKS: WebGL2RenderingContextBase['INVALID_INDEX'];
  readonly MAKS_SKŁADOWE_WYJŚCIA_WIERZCHOŁKÓW: WebGL2RenderingContextBase['MAX_VERTEX_OUTPUT_COMPONENTS'];
  readonly MAKS_SKŁADOWE_WEJŚCIA_FRAGMENTÓW: WebGL2RenderingContextBase['MAX_FRAGMENT_INPUT_COMPONENTS'];
  readonly MAKS_LIMIT_CZASU_OCZEKIWANIA_SERWERA: WebGL2RenderingContextBase['MAX_SERVER_WAIT_TIMEOUT'];
  readonly TYP_OBIEKTU: WebGL2RenderingContextBase['OBJECT_TYPE'];
  readonly WARUNEK_SYNCHRONIZACJI: WebGL2RenderingContextBase['SYNC_CONDITION'];
  readonly STAN_SYNCHRONIZACJI: WebGL2RenderingContextBase['SYNC_STATUS'];
  readonly FLAGI_SYNCHRONIZACJI: WebGL2RenderingContextBase['SYNC_FLAGS'];
  readonly OGRODZENIE_SYNCHRONIZACJI: WebGL2RenderingContextBase['SYNC_FENCE'];
  readonly SYNCHRONIZACJA_POLECENIA_GPU_UKOŃCZONE: WebGL2RenderingContextBase['SYNC_GPU_COMMANDS_COMPLETE'];
  readonly NIEZASYGNALIZOWANE: WebGL2RenderingContextBase['UNSIGNALED'];
  readonly ZASYGNALIZOWANE: WebGL2RenderingContextBase['SIGNALED'];
  readonly JUŻ_ZASYGNALIZOWANE: WebGL2RenderingContextBase['ALREADY_SIGNALED'];
  readonly LIMIT_CZASU_MINĄŁ: WebGL2RenderingContextBase['TIMEOUT_EXPIRED'];
  readonly WARUNEK_SPEŁNIONY: WebGL2RenderingContextBase['CONDITION_SATISFIED'];
  readonly OCZEKIWANIE_NIEUDANE: WebGL2RenderingContextBase['WAIT_FAILED'];
  readonly BIT_OPRÓŻNIENIA_POLECEŃ_SYNCHRONIZACJI: WebGL2RenderingContextBase['SYNC_FLUSH_COMMANDS_BIT'];
  readonly DZIELNIK_TABLICY_ATRYBUTU_WIERZCHOŁKA: WebGL2RenderingContextBase['VERTEX_ATTRIB_ARRAY_DIVISOR'];
  readonly DOWOLNE_PRÓBKI_PRZESZŁY: WebGL2RenderingContextBase['ANY_SAMPLES_PASSED'];
  readonly DOWOLNE_PRÓBKI_PRZESZŁY_ZACHOWAWCZO: WebGL2RenderingContextBase['ANY_SAMPLES_PASSED_CONSERVATIVE'];
  readonly DOWIĄZANIE_PRÓBNIKA: WebGL2RenderingContextBase['SAMPLER_BINDING'];
  readonly CAŁKOWITA_2_10_10_10_ODWR: WebGL2RenderingContextBase['INT_2_10_10_10_REV'];
  readonly SPRZĘŻENIE_TRANSFORMACJI: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK'];
  readonly SPRZĘŻENIE_TRANSFORMACJI_WSTRZYMANE: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_PAUSED'];
  readonly SPRZĘŻENIE_TRANSFORMACJI_AKTYWNE: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_ACTIVE'];
  readonly DOWIĄZANIE_SPRZĘŻENIA_TRANSFORMACJI: WebGL2RenderingContextBase['TRANSFORM_FEEDBACK_BINDING'];
  readonly NIEZMIENNY_FORMAT_TEKSTURY: WebGL2RenderingContextBase['TEXTURE_IMMUTABLE_FORMAT'];
  readonly MAKS_INDEKS_ELEMENTU: WebGL2RenderingContextBase['MAX_ELEMENT_INDEX'];
  readonly NIEZMIENNE_POZIOMY_TEKSTURY: WebGL2RenderingContextBase['TEXTURE_IMMUTABLE_LEVELS'];
  readonly LIMIT_CZASU_POMINIĘTY: WebGL2RenderingContextBase['TIMEOUT_IGNORED'];
  readonly MAKS_LIMIT_CZASU_OCZEKIWANIA_KLIENTA_WEBGL: WebGL2RenderingContextBase['MAX_CLIENT_WAIT_TIMEOUT_WEBGL'];
}
interface WebGL2RenderingContextOverloads {
  ustawDaneBufora: WebGL2RenderingContextOverloads['bufferData'];
  ustawCzęśćDanychBufora: WebGL2RenderingContextOverloads['bufferSubData'];
  załadujSkompresowanyObrazTekstury2D: WebGL2RenderingContextOverloads['compressedTexImage2D'];
  załadujSkompresowanyPodobrazTekstury2D: WebGL2RenderingContextOverloads['compressedTexSubImage2D'];
  odczytajPiksele: WebGL2RenderingContextOverloads['readPixels'];
  załadujObrazTekstury2D: WebGL2RenderingContextOverloads['texImage2D'];
  załadujPodobrazTekstury2D: WebGL2RenderingContextOverloads['texSubImage2D'];
  ustawUniform1fv: WebGL2RenderingContextOverloads['uniform1fv'];
  ustawUniform1iv: WebGL2RenderingContextOverloads['uniform1iv'];
  ustawUniform2fv: WebGL2RenderingContextOverloads['uniform2fv'];
  ustawUniform2iv: WebGL2RenderingContextOverloads['uniform2iv'];
  ustawUniform3fv: WebGL2RenderingContextOverloads['uniform3fv'];
  ustawUniform3iv: WebGL2RenderingContextOverloads['uniform3iv'];
  ustawUniform4fv: WebGL2RenderingContextOverloads['uniform4fv'];
  ustawUniform4iv: WebGL2RenderingContextOverloads['uniform4iv'];
  ustawUniformMacierz2fv: WebGL2RenderingContextOverloads['uniformMatrix2fv'];
  ustawUniformMacierz3fv: WebGL2RenderingContextOverloads['uniformMatrix3fv'];
  ustawUniformMacierz4fv: WebGL2RenderingContextOverloads['uniformMatrix4fv'];
}
interface WebGLActiveInfo {
  readonly nazwa: WebGLActiveInfo['name'];
  readonly rozmiar: WebGLActiveInfo['size'];
  readonly rodzajZdarzenia: WebGLActiveInfo['type'];
}
interface WebGLContextEvent {
  readonly komunikatStatusu: WebGLContextEvent['statusMessage'];
}
interface WebGLRenderingContextBase {
  readonly płótno: WebGLRenderingContextBase['canvas'];
  przestrzeńKolorówBuforaRysowania: WebGLRenderingContextBase['drawingBufferColorSpace'];
  readonly wysokośćBuforaRysowania: WebGLRenderingContextBase['drawingBufferHeight'];
  readonly szerokośćBuforaRysowania: WebGLRenderingContextBase['drawingBufferWidth'];
  przestrzeńKolorówRozpakowywania: WebGLRenderingContextBase['unpackColorSpace'];
  ustawAktywnąTeksturę: WebGLRenderingContextBase['activeTexture'];
  dołączShader: WebGLRenderingContextBase['attachShader'];
  dowiążLokalizacjęAtrybutu: WebGLRenderingContextBase['bindAttribLocation'];
  dowiążBufor: WebGLRenderingContextBase['bindBuffer'];
  dowiążBuforRamki: WebGLRenderingContextBase['bindFramebuffer'];
  dowiążBuforRenderowania: WebGLRenderingContextBase['bindRenderbuffer'];
  dowiążTeksturę: WebGLRenderingContextBase['bindTexture'];
  ustawKolorMieszania: WebGLRenderingContextBase['blendColor'];
  ustawRównanieMieszania: WebGLRenderingContextBase['blendEquation'];
  ustawOsobneRównaniaMieszania: WebGLRenderingContextBase['blendEquationSeparate'];
  ustawFunkcjęMieszania: WebGLRenderingContextBase['blendFunc'];
  ustawOsobneFunkcjeMieszania: WebGLRenderingContextBase['blendFuncSeparate'];
  sprawdźStanBuforaRamki: WebGLRenderingContextBase['checkFramebufferStatus'];
  wyczyść: WebGLRenderingContextBase['clear'];
  ustawKolorCzyszczenia: WebGLRenderingContextBase['clearColor'];
  ustawGłębięCzyszczenia: WebGLRenderingContextBase['clearDepth'];
  ustawSzablonCzyszczenia: WebGLRenderingContextBase['clearStencil'];
  ustawMaskęKolorów: WebGLRenderingContextBase['colorMask'];
  skompilujShader: WebGLRenderingContextBase['compileShader'];
  kopiujObrazTekstury2D: WebGLRenderingContextBase['copyTexImage2D'];
  kopiujPodobrazTekstury2D: WebGLRenderingContextBase['copyTexSubImage2D'];
  utwórzBufor: WebGLRenderingContextBase['createBuffer'];
  utwórzBuforRamki: WebGLRenderingContextBase['createFramebuffer'];
  utwórzProgram: WebGLRenderingContextBase['createProgram'];
  utwórzBuforRenderowania: WebGLRenderingContextBase['createRenderbuffer'];
  utwórzShader: WebGLRenderingContextBase['createShader'];
  utwórzTeksturę: WebGLRenderingContextBase['createTexture'];
  odrzucajŚciany: WebGLRenderingContextBase['cullFace'];
  skasujBufor: WebGLRenderingContextBase['deleteBuffer'];
  skasujBuforRamki: WebGLRenderingContextBase['deleteFramebuffer'];
  skasujProgram: WebGLRenderingContextBase['deleteProgram'];
  skasujBuforRenderowania: WebGLRenderingContextBase['deleteRenderbuffer'];
  skasujShader: WebGLRenderingContextBase['deleteShader'];
  skasujTeksturę: WebGLRenderingContextBase['deleteTexture'];
  ustawFunkcjęGłębi: WebGLRenderingContextBase['depthFunc'];
  ustawMaskęGłębi: WebGLRenderingContextBase['depthMask'];
  ustawZakresGłębi: WebGLRenderingContextBase['depthRange'];
  odłączShader: WebGLRenderingContextBase['detachShader'];
  dezaktywuj: WebGLRenderingContextBase['disable'];
  dezaktywujTablicęAtrybutówWierzchołków: WebGLRenderingContextBase['disableVertexAttribArray'];
  rysujTablice: WebGLRenderingContextBase['drawArrays'];
  rysujElementy: WebGLRenderingContextBase['drawElements'];
  aktywuj: WebGLRenderingContextBase['enable'];
  aktywujTablicęAtrybutówWierzchołków: WebGLRenderingContextBase['enableVertexAttribArray'];
  dokończ: WebGLRenderingContextBase['finish'];
  opróżnijKolejkęPoleceń: WebGLRenderingContextBase['flush'];
  podłączBuforRenderowania: WebGLRenderingContextBase['framebufferRenderbuffer'];
  podłączTeksturę2D: WebGLRenderingContextBase['framebufferTexture2D'];
  ustawPrzedniąŚcianę: WebGLRenderingContextBase['frontFace'];
  wygenerujMipmapę: WebGLRenderingContextBase['generateMipmap'];
  pobierzAktywnyAtrybut: WebGLRenderingContextBase['getActiveAttrib'];
  pobierzAktywnyUniform: WebGLRenderingContextBase['getActiveUniform'];
  pobierzDołączoneShadery: WebGLRenderingContextBase['getAttachedShaders'];
  pobierzLokalizacjęAtrybutu: WebGLRenderingContextBase['getAttribLocation'];
  pobierzParametrBufora: WebGLRenderingContextBase['getBufferParameter'];
  // @tłumaczy getContextAttributes
  pobierzAtrybutyKontekstu(): (WebGLContextAttributes & polskie.Wy_WebGLContextAttributes) | null;
  pobierzBłąd: WebGLRenderingContextBase['getError'];
  // @tłumaczy getExtension
  pobierzRozszerzenie(extensionName: "ANGLE_instanced_arrays"): (ANGLE_instanced_arrays & polskie.Wy_ANGLE_instanced_arrays) | null;
  pobierzRozszerzenie(extensionName: "EXT_blend_minmax"): (EXT_blend_minmax & polskie.Wy_EXT_blend_minmax) | null;
  pobierzRozszerzenie(extensionName: "EXT_color_buffer_float"): EXT_color_buffer_float | null;
  pobierzRozszerzenie(extensionName: "EXT_color_buffer_half_float"): (EXT_color_buffer_half_float & polskie.Wy_EXT_color_buffer_half_float) | null;
  pobierzRozszerzenie(extensionName: "EXT_float_blend"): EXT_float_blend | null;
  pobierzRozszerzenie(extensionName: "EXT_frag_depth"): EXT_frag_depth | null;
  pobierzRozszerzenie(extensionName: "EXT_sRGB"): (EXT_sRGB & polskie.Wy_EXT_sRGB) | null;
  pobierzRozszerzenie(extensionName: "EXT_shader_texture_lod"): EXT_shader_texture_lod | null;
  pobierzRozszerzenie(extensionName: "EXT_texture_compression_bptc"): (EXT_texture_compression_bptc & polskie.Wy_EXT_texture_compression_bptc) | null;
  pobierzRozszerzenie(extensionName: "EXT_texture_compression_rgtc"): (EXT_texture_compression_rgtc & polskie.Wy_EXT_texture_compression_rgtc) | null;
  pobierzRozszerzenie(extensionName: "EXT_texture_filter_anisotropic"): (EXT_texture_filter_anisotropic & polskie.Wy_EXT_texture_filter_anisotropic) | null;
  pobierzRozszerzenie(extensionName: "KHR_parallel_shader_compile"): (KHR_parallel_shader_compile & polskie.Wy_KHR_parallel_shader_compile) | null;
  pobierzRozszerzenie(extensionName: "OES_element_index_uint"): OES_element_index_uint | null;
  pobierzRozszerzenie(extensionName: "OES_fbo_render_mipmap"): OES_fbo_render_mipmap | null;
  pobierzRozszerzenie(extensionName: "OES_standard_derivatives"): (OES_standard_derivatives & polskie.Wy_OES_standard_derivatives) | null;
  pobierzRozszerzenie(extensionName: "OES_texture_float"): OES_texture_float | null;
  pobierzRozszerzenie(extensionName: "OES_texture_float_linear"): OES_texture_float_linear | null;
  pobierzRozszerzenie(extensionName: "OES_texture_half_float"): (OES_texture_half_float & polskie.Wy_OES_texture_half_float) | null;
  pobierzRozszerzenie(extensionName: "OES_texture_half_float_linear"): OES_texture_half_float_linear | null;
  pobierzRozszerzenie(extensionName: "OES_vertex_array_object"): (OES_vertex_array_object & polskie.Wy_OES_vertex_array_object) | null;
  pobierzRozszerzenie(extensionName: "OVR_multiview2"): (OVR_multiview2 & polskie.Wy_OVR_multiview2) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_color_buffer_float"): (WEBGL_color_buffer_float & polskie.Wy_WEBGL_color_buffer_float) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_compressed_texture_astc"): (WEBGL_compressed_texture_astc & polskie.Wy_WEBGL_compressed_texture_astc) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_compressed_texture_etc"): (WEBGL_compressed_texture_etc & polskie.Wy_WEBGL_compressed_texture_etc) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_compressed_texture_etc1"): (WEBGL_compressed_texture_etc1 & polskie.Wy_WEBGL_compressed_texture_etc1) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_compressed_texture_pvrtc"): (WEBGL_compressed_texture_pvrtc & polskie.Wy_WEBGL_compressed_texture_pvrtc) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_compressed_texture_s3tc"): (WEBGL_compressed_texture_s3tc & polskie.Wy_WEBGL_compressed_texture_s3tc) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_compressed_texture_s3tc_srgb"): (WEBGL_compressed_texture_s3tc_srgb & polskie.Wy_WEBGL_compressed_texture_s3tc_srgb) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_debug_renderer_info"): (WEBGL_debug_renderer_info & polskie.Wy_WEBGL_debug_renderer_info) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_debug_shaders"): (WEBGL_debug_shaders & polskie.Wy_WEBGL_debug_shaders) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_depth_texture"): (WEBGL_depth_texture & polskie.Wy_WEBGL_depth_texture) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_draw_buffers"): (WEBGL_draw_buffers & polskie.Wy_WEBGL_draw_buffers) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_lose_context"): (WEBGL_lose_context & polskie.Wy_WEBGL_lose_context) | null;
  pobierzRozszerzenie(extensionName: "WEBGL_multi_draw"): (WEBGL_multi_draw & polskie.Wy_WEBGL_multi_draw) | null;
  pobierzRozszerzenie(name: string): any;
  pobierzParametrZałącznikaBuforaRamki: WebGLRenderingContextBase['getFramebufferAttachmentParameter'];
  pobierzParametr: WebGLRenderingContextBase['getParameter'];
  pobierzDziennikProgramu: WebGLRenderingContextBase['getProgramInfoLog'];
  pobierzParametrProgramu: WebGLRenderingContextBase['getProgramParameter'];
  pobierzParametrBuforaRenderowania: WebGLRenderingContextBase['getRenderbufferParameter'];
  pobierzDziennikShadera: WebGLRenderingContextBase['getShaderInfoLog'];
  pobierzParametrShadera: WebGLRenderingContextBase['getShaderParameter'];
  pobierzFormatPrecyzjiShadera: WebGLRenderingContextBase['getShaderPrecisionFormat'];
  pobierzKodŹródłowyShadera: WebGLRenderingContextBase['getShaderSource'];
  pobierzObsługiwaneRozszerzenia: WebGLRenderingContextBase['getSupportedExtensions'];
  pobierzParametrTekstury: WebGLRenderingContextBase['getTexParameter'];
  pobierzUniform: WebGLRenderingContextBase['getUniform'];
  pobierzLokalizacjęUniformu: WebGLRenderingContextBase['getUniformLocation'];
  pobierzAtrybutWierzchołka: WebGLRenderingContextBase['getVertexAttrib'];
  pobierzPrzesunięcieAtrybutuWierzchołka: WebGLRenderingContextBase['getVertexAttribOffset'];
  wskazówka: WebGLRenderingContextBase['hint'];
  jestBuforem: WebGLRenderingContextBase['isBuffer'];
  czyKontekstUtracony: WebGLRenderingContextBase['isContextLost'];
  czyWłączone: WebGLRenderingContextBase['isEnabled'];
  czyBuforRamki: WebGLRenderingContextBase['isFramebuffer'];
  czyProgram: WebGLRenderingContextBase['isProgram'];
  czyBuforRenderowania: WebGLRenderingContextBase['isRenderbuffer'];
  czyShader: WebGLRenderingContextBase['isShader'];
  czyTekstura: WebGLRenderingContextBase['isTexture'];
  szerokośćLinii: WebGLRenderingContextBase['lineWidth'];
  skonsolidujProgram: WebGLRenderingContextBase['linkProgram'];
  ustawPrzechowywaniePikseli: WebGLRenderingContextBase['pixelStorei'];
  przesunięcieWielokąta: WebGLRenderingContextBase['polygonOffset'];
  przydzielPamięćBuforaRenderowania: WebGLRenderingContextBase['renderbufferStorage'];
  ustawPokryciePróbek: WebGLRenderingContextBase['sampleCoverage'];
  ustawProstokątNożyczek: WebGLRenderingContextBase['scissor'];
  ustawKodShadera: WebGLRenderingContextBase['shaderSource'];
  ustawFunkcjęSzablonu: WebGLRenderingContextBase['stencilFunc'];
  ustawOsobnąFunkcjęSzablonu: WebGLRenderingContextBase['stencilFuncSeparate'];
  ustawMaskęSzablonu: WebGLRenderingContextBase['stencilMask'];
  ustawOsobnąMaskęSzablonu: WebGLRenderingContextBase['stencilMaskSeparate'];
  ustawOperacjęSzablonu: WebGLRenderingContextBase['stencilOp'];
  ustawOsobnąOperacjęSzablonu: WebGLRenderingContextBase['stencilOpSeparate'];
  ustawZmiennoprzecinkowyParametrTekstury: WebGLRenderingContextBase['texParameterf'];
  ustawCałkowityParametrTekstury: WebGLRenderingContextBase['texParameteri'];
  ustawUniform1f: WebGLRenderingContextBase['uniform1f'];
  ustawUniform1i: WebGLRenderingContextBase['uniform1i'];
  ustawUniform2f: WebGLRenderingContextBase['uniform2f'];
  ustawUniform2i: WebGLRenderingContextBase['uniform2i'];
  ustawUniform3f: WebGLRenderingContextBase['uniform3f'];
  ustawUniform3i: WebGLRenderingContextBase['uniform3i'];
  ustawUniform4f: WebGLRenderingContextBase['uniform4f'];
  ustawUniform4i: WebGLRenderingContextBase['uniform4i'];
  użyjProgramu: WebGLRenderingContextBase['useProgram'];
  zwalidujProgram: WebGLRenderingContextBase['validateProgram'];
  ustawAtrybutWierzchołka1f: WebGLRenderingContextBase['vertexAttrib1f'];
  ustawAtrybutWierzchołka1fv: WebGLRenderingContextBase['vertexAttrib1fv'];
  ustawAtrybutWierzchołka2f: WebGLRenderingContextBase['vertexAttrib2f'];
  ustawAtrybutWierzchołka2fv: WebGLRenderingContextBase['vertexAttrib2fv'];
  ustawAtrybutWierzchołka3f: WebGLRenderingContextBase['vertexAttrib3f'];
  ustawAtrybutWierzchołka3fv: WebGLRenderingContextBase['vertexAttrib3fv'];
  ustawAtrybutWierzchołka4f: WebGLRenderingContextBase['vertexAttrib4f'];
  ustawAtrybutWierzchołka4fv: WebGLRenderingContextBase['vertexAttrib4fv'];
  ustawWskaźnikAtrybutuWierzchołka: WebGLRenderingContextBase['vertexAttribPointer'];
  ustawObszarWidoku: WebGLRenderingContextBase['viewport'];
  readonly BIT_BUFORA_GŁĘBI: WebGLRenderingContextBase['DEPTH_BUFFER_BIT'];
  readonly BIT_BUFORA_SZABLONU: WebGLRenderingContextBase['STENCIL_BUFFER_BIT'];
  readonly BIT_BUFORA_KOLORU: WebGLRenderingContextBase['COLOR_BUFFER_BIT'];
  readonly PUNKTY: WebGLRenderingContextBase['POINTS'];
  readonly ODCINKI: WebGLRenderingContextBase['LINES'];
  readonly PĘTLA_ODCINKÓW: WebGLRenderingContextBase['LINE_LOOP'];
  readonly PASMO_ODCINKÓW: WebGLRenderingContextBase['LINE_STRIP'];
  readonly TRÓJKĄTY: WebGLRenderingContextBase['TRIANGLES'];
  readonly PASMO_TRÓJKĄTÓW: WebGLRenderingContextBase['TRIANGLE_STRIP'];
  readonly WACHLARZ_TRÓJKĄTÓW: WebGLRenderingContextBase['TRIANGLE_FAN'];
  readonly JEDEN: WebGLRenderingContextBase['ONE'];
  readonly KOLOR_ŹRÓDŁA: WebGLRenderingContextBase['SRC_COLOR'];
  readonly JEDEN_MINUS_KOLOR_ŹRÓDŁA: WebGLRenderingContextBase['ONE_MINUS_SRC_COLOR'];
  readonly ALFA_ŹRÓDŁA: WebGLRenderingContextBase['SRC_ALPHA'];
  readonly JEDEN_MINUS_ALFA_ŹRÓDŁA: WebGLRenderingContextBase['ONE_MINUS_SRC_ALPHA'];
  readonly ALFA_CELU: WebGLRenderingContextBase['DST_ALPHA'];
  readonly JEDEN_MINUS_ALFA_CELU: WebGLRenderingContextBase['ONE_MINUS_DST_ALPHA'];
  readonly KOLOR_CELU: WebGLRenderingContextBase['DST_COLOR'];
  readonly JEDEN_MINUS_KOLOR_CELU: WebGLRenderingContextBase['ONE_MINUS_DST_COLOR'];
  readonly NASYCONA_ALFA_ŹRÓDŁA: WebGLRenderingContextBase['SRC_ALPHA_SATURATE'];
  readonly FUNKCJA_DODAWANIA: WebGLRenderingContextBase['FUNC_ADD'];
  readonly RÓWNANIE_MIESZANIA: WebGLRenderingContextBase['BLEND_EQUATION'];
  readonly RÓWNANIE_MIESZANIA_RGB: WebGLRenderingContextBase['BLEND_EQUATION_RGB'];
  readonly RÓWNANIE_MIESZANIA_ALFY: WebGLRenderingContextBase['BLEND_EQUATION_ALPHA'];
  readonly FUNKCJA_ODEJMOWANIA: WebGLRenderingContextBase['FUNC_SUBTRACT'];
  readonly FUNKCJA_ODEJMOWANIA_ODWROTNEGO: WebGLRenderingContextBase['FUNC_REVERSE_SUBTRACT'];
  readonly RGB_CELU_MIESZANIA: WebGLRenderingContextBase['BLEND_DST_RGB'];
  readonly RGB_ŹRÓDŁA_MIESZANIA: WebGLRenderingContextBase['BLEND_SRC_RGB'];
  readonly ALFA_CELU_MIESZANIA: WebGLRenderingContextBase['BLEND_DST_ALPHA'];
  readonly ALFA_ŹRÓDŁA_MIESZANIA: WebGLRenderingContextBase['BLEND_SRC_ALPHA'];
  readonly STAŁY_KOLOR: WebGLRenderingContextBase['CONSTANT_COLOR'];
  readonly JEDEN_MINUS_STAŁY_KOLOR: WebGLRenderingContextBase['ONE_MINUS_CONSTANT_COLOR'];
  readonly STAŁA_ALFA: WebGLRenderingContextBase['CONSTANT_ALPHA'];
  readonly JEDEN_MINUS_STAŁA_ALFA: WebGLRenderingContextBase['ONE_MINUS_CONSTANT_ALPHA'];
  readonly KOLOR_MIESZANIA: WebGLRenderingContextBase['BLEND_COLOR'];
  readonly BUFOR_TABLICY: WebGLRenderingContextBase['ARRAY_BUFFER'];
  readonly BUFOR_TABLICY_ELEMENTÓW: WebGLRenderingContextBase['ELEMENT_ARRAY_BUFFER'];
  readonly DOWIĄZANIE_BUFORA_TABLICY: WebGLRenderingContextBase['ARRAY_BUFFER_BINDING'];
  readonly DOWIĄZANIE_BUFORA_TABLICY_ELEMENTÓW: WebGLRenderingContextBase['ELEMENT_ARRAY_BUFFER_BINDING'];
  readonly STRUMIENIOWE_RYSOWANIE: WebGLRenderingContextBase['STREAM_DRAW'];
  readonly STATYCZNE_RYSOWANIE: WebGLRenderingContextBase['STATIC_DRAW'];
  readonly DYNAMICZNE_RYSOWANIE: WebGLRenderingContextBase['DYNAMIC_DRAW'];
  readonly ROZMIAR_BUFORA: WebGLRenderingContextBase['BUFFER_SIZE'];
  readonly UŻYCIE_BUFORA: WebGLRenderingContextBase['BUFFER_USAGE'];
  readonly BIEŻĄCY_ATRYBUT_WIERZCHOŁKA: WebGLRenderingContextBase['CURRENT_VERTEX_ATTRIB'];
  readonly PRZÓD: WebGLRenderingContextBase['FRONT'];
  readonly TYŁ: WebGLRenderingContextBase['BACK'];
  readonly PRZÓD_I_TYŁ: WebGLRenderingContextBase['FRONT_AND_BACK'];
  readonly ODRZUCANIE_ŚCIAN: WebGLRenderingContextBase['CULL_FACE'];
  readonly MIESZANIE: WebGLRenderingContextBase['BLEND'];
  readonly ROZPRASZANIE: WebGLRenderingContextBase['DITHER'];
  readonly TEST_SZABLONU: WebGLRenderingContextBase['STENCIL_TEST'];
  readonly TEST_GŁĘBI: WebGLRenderingContextBase['DEPTH_TEST'];
  readonly TEST_NOŻYCZEK: WebGLRenderingContextBase['SCISSOR_TEST'];
  readonly PRZESUNIĘCIE_WIELOKĄTA_WYPEŁNIENIA: WebGLRenderingContextBase['POLYGON_OFFSET_FILL'];
  readonly PRÓBKUJ_ALFĘ_NA_POKRYCIE: WebGLRenderingContextBase['SAMPLE_ALPHA_TO_COVERAGE'];
  readonly POKRYCIE_PRÓBEK: WebGLRenderingContextBase['SAMPLE_COVERAGE'];
  readonly BEZ_BŁĘDU: WebGLRenderingContextBase['NO_ERROR'];
  readonly NIEPOPRAWNE_WYLICZENIE: WebGLRenderingContextBase['INVALID_ENUM'];
  readonly NIEPOPRAWNA_WARTOŚĆ: WebGLRenderingContextBase['INVALID_VALUE'];
  readonly NIEPOPRAWNA_OPERACJA: WebGLRenderingContextBase['INVALID_OPERATION'];
  readonly BRAK_PAMIĘCI: WebGLRenderingContextBase['OUT_OF_MEMORY'];
  readonly ZGODNIE_Z_ZEGAREM: WebGLRenderingContextBase['CW'];
  readonly PRZECIWNIE_DO_ZEGARA: WebGLRenderingContextBase['CCW'];
  readonly SZEROKOŚĆ_LINII: WebGLRenderingContextBase['LINE_WIDTH'];
  readonly ZAKRES_ROZMIARÓW_PUNKTU_Z_ALIASINGIEM: WebGLRenderingContextBase['ALIASED_POINT_SIZE_RANGE'];
  readonly ZAKRES_SZEROKOŚCI_LINII_Z_ALIASINGIEM: WebGLRenderingContextBase['ALIASED_LINE_WIDTH_RANGE'];
  readonly TRYB_ODRZUCANIA_ŚCIAN: WebGLRenderingContextBase['CULL_FACE_MODE'];
  readonly PRZEDNIA_ŚCIANA: WebGLRenderingContextBase['FRONT_FACE'];
  readonly ZAKRES_GŁĘBI: WebGLRenderingContextBase['DEPTH_RANGE'];
  readonly MASKA_ZAPISU_GŁĘBI: WebGLRenderingContextBase['DEPTH_WRITEMASK'];
  readonly WARTOŚĆ_CZYSZCZENIA_GŁĘBI: WebGLRenderingContextBase['DEPTH_CLEAR_VALUE'];
  readonly FUNKCJA_GŁĘBI: WebGLRenderingContextBase['DEPTH_FUNC'];
  readonly WARTOŚĆ_CZYSZCZENIA_SZABLONU: WebGLRenderingContextBase['STENCIL_CLEAR_VALUE'];
  readonly SZABLON_FUNKCJA: WebGLRenderingContextBase['STENCIL_FUNC'];
  readonly SZABLON_NIEPOWODZENIE: WebGLRenderingContextBase['STENCIL_FAIL'];
  readonly SZABLON_ZDANY_GŁĘBIA_NIEZDANA: WebGLRenderingContextBase['STENCIL_PASS_DEPTH_FAIL'];
  readonly SZABLON_ZDANY_GŁĘBIA_ZDANA: WebGLRenderingContextBase['STENCIL_PASS_DEPTH_PASS'];
  readonly SZABLON_ODNIESIENIE: WebGLRenderingContextBase['STENCIL_REF'];
  readonly SZABLON_MASKA_WARTOŚCI: WebGLRenderingContextBase['STENCIL_VALUE_MASK'];
  readonly SZABLON_MASKA_ZAPISU: WebGLRenderingContextBase['STENCIL_WRITEMASK'];
  readonly SZABLON_TYŁU_FUNKCJA: WebGLRenderingContextBase['STENCIL_BACK_FUNC'];
  readonly SZABLON_TYŁU_NIEPOWODZENIE: WebGLRenderingContextBase['STENCIL_BACK_FAIL'];
  readonly SZABLON_TYŁU_ZDANY_GŁĘBIA_NIEZDANA: WebGLRenderingContextBase['STENCIL_BACK_PASS_DEPTH_FAIL'];
  readonly SZABLON_TYŁU_ZDANY_GŁĘBIA_ZDANA: WebGLRenderingContextBase['STENCIL_BACK_PASS_DEPTH_PASS'];
  readonly SZABLON_TYŁU_ODNIESIENIE: WebGLRenderingContextBase['STENCIL_BACK_REF'];
  readonly SZABLON_TYŁU_MASKA_WARTOŚCI: WebGLRenderingContextBase['STENCIL_BACK_VALUE_MASK'];
  readonly SZABLON_TYŁU_MASKA_ZAPISU: WebGLRenderingContextBase['STENCIL_BACK_WRITEMASK'];
  readonly OBSZAR_WIDOKU: WebGLRenderingContextBase['VIEWPORT'];
  readonly PROSTOKĄT_NOŻYCZEK: WebGLRenderingContextBase['SCISSOR_BOX'];
  readonly WARTOŚĆ_CZYSZCZENIA_KOLORU: WebGLRenderingContextBase['COLOR_CLEAR_VALUE'];
  readonly MASKA_ZAPISU_KOLORU: WebGLRenderingContextBase['COLOR_WRITEMASK'];
  readonly WYRÓWNANIE_ROZPAKOWYWANIA: WebGLRenderingContextBase['UNPACK_ALIGNMENT'];
  readonly WYRÓWNANIE_PAKOWANIA: WebGLRenderingContextBase['PACK_ALIGNMENT'];
  readonly MAKS_ROZMIAR_TEKSTURY: WebGLRenderingContextBase['MAX_TEXTURE_SIZE'];
  readonly MAKS_WYMIARY_OBSZARU_WIDOKU: WebGLRenderingContextBase['MAX_VIEWPORT_DIMS'];
  readonly BITY_SUBPIKSELI: WebGLRenderingContextBase['SUBPIXEL_BITS'];
  readonly BITY_CZERWONE: WebGLRenderingContextBase['RED_BITS'];
  readonly BITY_ZIELONE: WebGLRenderingContextBase['GREEN_BITS'];
  readonly BITY_NIEBIESKIE: WebGLRenderingContextBase['BLUE_BITS'];
  readonly BITY_ALFY: WebGLRenderingContextBase['ALPHA_BITS'];
  readonly BITY_GŁĘBI: WebGLRenderingContextBase['DEPTH_BITS'];
  readonly BITY_SZABLONU: WebGLRenderingContextBase['STENCIL_BITS'];
  readonly JEDNOSTKI_PRZESUNIĘCIA_WIELOKĄTA: WebGLRenderingContextBase['POLYGON_OFFSET_UNITS'];
  readonly WSPÓŁCZYNNIK_PRZESUNIĘCIA_WIELOKĄTA: WebGLRenderingContextBase['POLYGON_OFFSET_FACTOR'];
  readonly DOWIĄZANIE_TEKSTURY_2D: WebGLRenderingContextBase['TEXTURE_BINDING_2D'];
  readonly BUFORY_PRÓBEK: WebGLRenderingContextBase['SAMPLE_BUFFERS'];
  readonly PRÓBKI: WebGLRenderingContextBase['SAMPLES'];
  readonly WARTOŚĆ_POKRYCIA_PRÓBEK: WebGLRenderingContextBase['SAMPLE_COVERAGE_VALUE'];
  readonly ODWRÓCONE_POKRYCIE_PRÓBEK: WebGLRenderingContextBase['SAMPLE_COVERAGE_INVERT'];
  readonly SKOMPRESOWANE_FORMATY_TEKSTUR: WebGLRenderingContextBase['COMPRESSED_TEXTURE_FORMATS'];
  readonly BEZ_PREFERENCJI: WebGLRenderingContextBase['DONT_CARE'];
  readonly NAJSZYBSZE: WebGLRenderingContextBase['FASTEST'];
  readonly NAJŁADNIEJSZE: WebGLRenderingContextBase['NICEST'];
  readonly WSKAZÓWKA_GENEROWANIA_MIPMAP: WebGLRenderingContextBase['GENERATE_MIPMAP_HINT'];
  readonly BAJT: WebGLRenderingContextBase['BYTE'];
  readonly BAJT_BEZ_ZNAKU: WebGLRenderingContextBase['UNSIGNED_BYTE'];
  readonly LICZBA_KRÓTKA: WebGLRenderingContextBase['SHORT'];
  readonly LICZBA_KRÓTKA_BEZ_ZNAKU: WebGLRenderingContextBase['UNSIGNED_SHORT'];
  readonly CAŁKOWITA: WebGLRenderingContextBase['INT'];
  readonly CAŁKOWITA_BEZ_ZNAKU: WebGLRenderingContextBase['UNSIGNED_INT'];
  readonly ZMIENNOPRZECINKOWY: WebGLRenderingContextBase['FLOAT'];
  readonly SKŁADOWA_GŁĘBI: WebGLRenderingContextBase['DEPTH_COMPONENT'];
  readonly ALFA: WebGLRenderingContextBase['ALPHA'];
  readonly LUMINANCJA: WebGLRenderingContextBase['LUMINANCE'];
  readonly LUMINANCJA_ALFA: WebGLRenderingContextBase['LUMINANCE_ALPHA'];
  readonly LICZBA_KRÓTKA_BEZ_ZNAKU_4_4_4_4: WebGLRenderingContextBase['UNSIGNED_SHORT_4_4_4_4'];
  readonly LICZBA_KRÓTKA_BEZ_ZNAKU_5_5_5_1: WebGLRenderingContextBase['UNSIGNED_SHORT_5_5_5_1'];
  readonly LICZBA_KRÓTKA_BEZ_ZNAKU_5_6_5: WebGLRenderingContextBase['UNSIGNED_SHORT_5_6_5'];
  readonly SHADER_FRAGMENTÓW: WebGLRenderingContextBase['FRAGMENT_SHADER'];
  readonly SHADER_WIERZCHOŁKÓW: WebGLRenderingContextBase['VERTEX_SHADER'];
  readonly MAKS_ATRYBUTY_WIERZCHOŁKÓW: WebGLRenderingContextBase['MAX_VERTEX_ATTRIBS'];
  readonly MAKS_WEKTORY_UNIFORMÓW_WIERZCHOŁKÓW: WebGLRenderingContextBase['MAX_VERTEX_UNIFORM_VECTORS'];
  readonly MAKS_WEKTORY_ZMIENNYCH_INTERPOLOWANYCH: WebGLRenderingContextBase['MAX_VARYING_VECTORS'];
  readonly MAKS_ŁĄCZNE_JEDNOSTKI_TEKSTUR: WebGLRenderingContextBase['MAX_COMBINED_TEXTURE_IMAGE_UNITS'];
  readonly MAKS_JEDNOSTKI_TEKSTUR_WIERZCHOŁKÓW: WebGLRenderingContextBase['MAX_VERTEX_TEXTURE_IMAGE_UNITS'];
  readonly MAKS_JEDNOSTKI_TEKSTUR: WebGLRenderingContextBase['MAX_TEXTURE_IMAGE_UNITS'];
  readonly MAKS_WEKTORY_UNIFORMÓW_FRAGMENTÓW: WebGLRenderingContextBase['MAX_FRAGMENT_UNIFORM_VECTORS'];
  readonly TYP_SHADERA: WebGLRenderingContextBase['SHADER_TYPE'];
  readonly STAN_USUNIĘCIA: WebGLRenderingContextBase['DELETE_STATUS'];
  readonly STAN_KONSOLIDACJI: WebGLRenderingContextBase['LINK_STATUS'];
  readonly STAN_WALIDACJI: WebGLRenderingContextBase['VALIDATE_STATUS'];
  readonly DOŁĄCZONE_SHADERY: WebGLRenderingContextBase['ATTACHED_SHADERS'];
  readonly AKTYWNE_UNIFORMY: WebGLRenderingContextBase['ACTIVE_UNIFORMS'];
  readonly AKTYWNE_ATRYBUTY: WebGLRenderingContextBase['ACTIVE_ATTRIBUTES'];
  readonly WERSJA_JĘZYKA_CIENIOWANIA: WebGLRenderingContextBase['SHADING_LANGUAGE_VERSION'];
  readonly BIEŻĄCY_PROGRAM: WebGLRenderingContextBase['CURRENT_PROGRAM'];
  readonly NIGDY: WebGLRenderingContextBase['NEVER'];
  readonly MNIEJSZE: WebGLRenderingContextBase['LESS'];
  readonly RÓWNE: WebGLRenderingContextBase['EQUAL'];
  readonly MNIEJSZE_LUB_RÓWNE: WebGLRenderingContextBase['LEQUAL'];
  readonly WIĘKSZE: WebGLRenderingContextBase['GREATER'];
  readonly RÓŻNE: WebGLRenderingContextBase['NOTEQUAL'];
  readonly WIĘKSZE_LUB_RÓWNE: WebGLRenderingContextBase['GEQUAL'];
  readonly ZAWSZE: WebGLRenderingContextBase['ALWAYS'];
  readonly ZACHOWAJ: WebGLRenderingContextBase['KEEP'];
  readonly ZASTĄP: WebGLRenderingContextBase['REPLACE'];
  readonly ZWIĘKSZ: WebGLRenderingContextBase['INCR'];
  readonly ZMNIEJSZ: WebGLRenderingContextBase['DECR'];
  readonly ODWRÓĆ: WebGLRenderingContextBase['INVERT'];
  readonly ZWIĘKSZ_Z_ZAWIJANIEM: WebGLRenderingContextBase['INCR_WRAP'];
  readonly ZMNIEJSZ_Z_ZAWIJANIEM: WebGLRenderingContextBase['DECR_WRAP'];
  readonly DOSTAWCA: WebGLRenderingContextBase['VENDOR'];
  readonly MECHANIZM_RENDERUJĄCY: WebGLRenderingContextBase['RENDERER'];
  readonly WERSJA: WebGLRenderingContextBase['VERSION'];
  readonly NAJBLIŻSZE: WebGLRenderingContextBase['NEAREST'];
  readonly LINIOWE: WebGLRenderingContextBase['LINEAR'];
  readonly NAJBLIŻSZE_MIPMAP_NAJBLIŻSZE: WebGLRenderingContextBase['NEAREST_MIPMAP_NEAREST'];
  readonly LINIOWE_MIPMAP_NAJBLIŻSZE: WebGLRenderingContextBase['LINEAR_MIPMAP_NEAREST'];
  readonly NAJBLIŻSZE_MIPMAP_LINIOWE: WebGLRenderingContextBase['NEAREST_MIPMAP_LINEAR'];
  readonly LINIOWE_MIPMAP_LINIOWE: WebGLRenderingContextBase['LINEAR_MIPMAP_LINEAR'];
  readonly FILTR_POWIĘKSZANIA_TEKSTURY: WebGLRenderingContextBase['TEXTURE_MAG_FILTER'];
  readonly FILTR_POMNIEJSZANIA_TEKSTURY: WebGLRenderingContextBase['TEXTURE_MIN_FILTER'];
  readonly ZAWIJANIE_TEKSTURY_S: WebGLRenderingContextBase['TEXTURE_WRAP_S'];
  readonly ZAWIJANIE_TEKSTURY_T: WebGLRenderingContextBase['TEXTURE_WRAP_T'];
  readonly TEKSTURA_2D: WebGLRenderingContextBase['TEXTURE_2D'];
  readonly TEKSTURA: WebGLRenderingContextBase['TEXTURE'];
  readonly MAPA_SZEŚCIENNA_TEKSTURY: WebGLRenderingContextBase['TEXTURE_CUBE_MAP'];
  readonly DOWIĄZANIE_MAPY_SZEŚCIENNEJ: WebGLRenderingContextBase['TEXTURE_BINDING_CUBE_MAP'];
  readonly MAPA_SZEŚCIENNA_DODATNIE_X: WebGLRenderingContextBase['TEXTURE_CUBE_MAP_POSITIVE_X'];
  readonly MAPA_SZEŚCIENNA_UJEMNE_X: WebGLRenderingContextBase['TEXTURE_CUBE_MAP_NEGATIVE_X'];
  readonly MAPA_SZEŚCIENNA_DODATNIE_Y: WebGLRenderingContextBase['TEXTURE_CUBE_MAP_POSITIVE_Y'];
  readonly MAPA_SZEŚCIENNA_UJEMNE_Y: WebGLRenderingContextBase['TEXTURE_CUBE_MAP_NEGATIVE_Y'];
  readonly MAPA_SZEŚCIENNA_DODATNIE_Z: WebGLRenderingContextBase['TEXTURE_CUBE_MAP_POSITIVE_Z'];
  readonly MAPA_SZEŚCIENNA_UJEMNE_Z: WebGLRenderingContextBase['TEXTURE_CUBE_MAP_NEGATIVE_Z'];
  readonly MAKS_ROZMIAR_TEKSTURY_MAPY_SZEŚCIENNEJ: WebGLRenderingContextBase['MAX_CUBE_MAP_TEXTURE_SIZE'];
  readonly TEKSTURA0: WebGLRenderingContextBase['TEXTURE0'];
  readonly TEKSTURA1: WebGLRenderingContextBase['TEXTURE1'];
  readonly TEKSTURA2: WebGLRenderingContextBase['TEXTURE2'];
  readonly TEKSTURA3: WebGLRenderingContextBase['TEXTURE3'];
  readonly TEKSTURA4: WebGLRenderingContextBase['TEXTURE4'];
  readonly TEKSTURA5: WebGLRenderingContextBase['TEXTURE5'];
  readonly TEKSTURA6: WebGLRenderingContextBase['TEXTURE6'];
  readonly TEKSTURA7: WebGLRenderingContextBase['TEXTURE7'];
  readonly TEKSTURA8: WebGLRenderingContextBase['TEXTURE8'];
  readonly TEKSTURA9: WebGLRenderingContextBase['TEXTURE9'];
  readonly TEKSTURA10: WebGLRenderingContextBase['TEXTURE10'];
  readonly TEKSTURA11: WebGLRenderingContextBase['TEXTURE11'];
  readonly TEKSTURA12: WebGLRenderingContextBase['TEXTURE12'];
  readonly TEKSTURA13: WebGLRenderingContextBase['TEXTURE13'];
  readonly TEKSTURA14: WebGLRenderingContextBase['TEXTURE14'];
  readonly TEKSTURA15: WebGLRenderingContextBase['TEXTURE15'];
  readonly TEKSTURA16: WebGLRenderingContextBase['TEXTURE16'];
  readonly TEKSTURA17: WebGLRenderingContextBase['TEXTURE17'];
  readonly TEKSTURA18: WebGLRenderingContextBase['TEXTURE18'];
  readonly TEKSTURA19: WebGLRenderingContextBase['TEXTURE19'];
  readonly TEKSTURA20: WebGLRenderingContextBase['TEXTURE20'];
  readonly TEKSTURA21: WebGLRenderingContextBase['TEXTURE21'];
  readonly TEKSTURA22: WebGLRenderingContextBase['TEXTURE22'];
  readonly TEKSTURA23: WebGLRenderingContextBase['TEXTURE23'];
  readonly TEKSTURA24: WebGLRenderingContextBase['TEXTURE24'];
  readonly TEKSTURA25: WebGLRenderingContextBase['TEXTURE25'];
  readonly TEKSTURA26: WebGLRenderingContextBase['TEXTURE26'];
  readonly TEKSTURA27: WebGLRenderingContextBase['TEXTURE27'];
  readonly TEKSTURA28: WebGLRenderingContextBase['TEXTURE28'];
  readonly TEKSTURA29: WebGLRenderingContextBase['TEXTURE29'];
  readonly TEKSTURA30: WebGLRenderingContextBase['TEXTURE30'];
  readonly TEKSTURA31: WebGLRenderingContextBase['TEXTURE31'];
  readonly AKTYWNA_TEKSTURA: WebGLRenderingContextBase['ACTIVE_TEXTURE'];
  readonly POWTARZANIE: WebGLRenderingContextBase['REPEAT'];
  readonly PRZYTNIJ_DO_KRAWĘDZI: WebGLRenderingContextBase['CLAMP_TO_EDGE'];
  readonly POWTARZANIE_LUSTRZANE: WebGLRenderingContextBase['MIRRORED_REPEAT'];
  readonly WEKTOR_ZMIENNOPRZECINKOWY2: WebGLRenderingContextBase['FLOAT_VEC2'];
  readonly WEKTOR_ZMIENNOPRZECINKOWY3: WebGLRenderingContextBase['FLOAT_VEC3'];
  readonly WEKTOR_ZMIENNOPRZECINKOWY4: WebGLRenderingContextBase['FLOAT_VEC4'];
  readonly WEKTOR_CAŁKOWITY2: WebGLRenderingContextBase['INT_VEC2'];
  readonly WEKTOR_CAŁKOWITY3: WebGLRenderingContextBase['INT_VEC3'];
  readonly WEKTOR_CAŁKOWITY4: WebGLRenderingContextBase['INT_VEC4'];
  readonly WEKTOR_LOGICZNY2: WebGLRenderingContextBase['BOOL_VEC2'];
  readonly WEKTOR_LOGICZNY3: WebGLRenderingContextBase['BOOL_VEC3'];
  readonly WEKTOR_LOGICZNY4: WebGLRenderingContextBase['BOOL_VEC4'];
  readonly MACIERZ_ZMIENNOPRZECINKOWA2: WebGLRenderingContextBase['FLOAT_MAT2'];
  readonly MACIERZ_ZMIENNOPRZECINKOWA3: WebGLRenderingContextBase['FLOAT_MAT3'];
  readonly MACIERZ_ZMIENNOPRZECINKOWA4: WebGLRenderingContextBase['FLOAT_MAT4'];
  readonly PRÓBNIK_2D: WebGLRenderingContextBase['SAMPLER_2D'];
  readonly PRÓBNIK_SZEŚCIENNY: WebGLRenderingContextBase['SAMPLER_CUBE'];
  readonly TABLICA_ATRYBUTU_WIERZCHOŁKA_WŁĄCZONA: WebGLRenderingContextBase['VERTEX_ATTRIB_ARRAY_ENABLED'];
  readonly ROZMIAR_TABLICY_ATRYBUTU_WIERZCHOŁKA: WebGLRenderingContextBase['VERTEX_ATTRIB_ARRAY_SIZE'];
  readonly SKOK_TABLICY_ATRYBUTU_WIERZCHOŁKA: WebGLRenderingContextBase['VERTEX_ATTRIB_ARRAY_STRIDE'];
  readonly TYP_TABLICY_ATRYBUTU_WIERZCHOŁKA: WebGLRenderingContextBase['VERTEX_ATTRIB_ARRAY_TYPE'];
  readonly TABLICA_ATRYBUTU_WIERZCHOŁKA_ZNORMALIZOWANA: WebGLRenderingContextBase['VERTEX_ATTRIB_ARRAY_NORMALIZED'];
  readonly WSKAŹNIK_TABLICY_ATRYBUTU_WIERZCHOŁKA: WebGLRenderingContextBase['VERTEX_ATTRIB_ARRAY_POINTER'];
  readonly DOWIĄZANIE_BUFORA_TABLICY_ATRYBUTU_WIERZCHOŁKA: WebGLRenderingContextBase['VERTEX_ATTRIB_ARRAY_BUFFER_BINDING'];
  readonly TYP_ODCZYTU_KOLORU_IMPLEMENTACJI: WebGLRenderingContextBase['IMPLEMENTATION_COLOR_READ_TYPE'];
  readonly FORMAT_ODCZYTU_KOLORU_IMPLEMENTACJI: WebGLRenderingContextBase['IMPLEMENTATION_COLOR_READ_FORMAT'];
  readonly STAN_KOMPILACJI: WebGLRenderingContextBase['COMPILE_STATUS'];
  readonly NISKA_ZMIENNOPRZECINKOWA: WebGLRenderingContextBase['LOW_FLOAT'];
  readonly ŚREDNIA_ZMIENNOPRZECINKOWA: WebGLRenderingContextBase['MEDIUM_FLOAT'];
  readonly WYSOKA_ZMIENNOPRZECINKOWA: WebGLRenderingContextBase['HIGH_FLOAT'];
  readonly NISKA_CAŁKOWITA: WebGLRenderingContextBase['LOW_INT'];
  readonly ŚREDNIA_CAŁKOWITA: WebGLRenderingContextBase['MEDIUM_INT'];
  readonly WYSOKA_CAŁKOWITA: WebGLRenderingContextBase['HIGH_INT'];
  readonly BUFOR_RAMKI: WebGLRenderingContextBase['FRAMEBUFFER'];
  readonly BUFOR_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER'];
  readonly SKŁADOWA_GŁĘBI16: WebGLRenderingContextBase['DEPTH_COMPONENT16'];
  readonly INDEKS_SZABLONU8: WebGLRenderingContextBase['STENCIL_INDEX8'];
  readonly GŁĘBIA_SZABLON: WebGLRenderingContextBase['DEPTH_STENCIL'];
  readonly SZEROKOŚĆ_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_WIDTH'];
  readonly WYSOKOŚĆ_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_HEIGHT'];
  readonly FORMAT_WEWNĘTRZNY_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_INTERNAL_FORMAT'];
  readonly ROZMIAR_CZERWONEGO_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_RED_SIZE'];
  readonly ROZMIAR_ZIELONEGO_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_GREEN_SIZE'];
  readonly ROZMIAR_NIEBIESKIEGO_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_BLUE_SIZE'];
  readonly ROZMIAR_ALFY_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_ALPHA_SIZE'];
  readonly ROZMIAR_GŁĘBI_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_DEPTH_SIZE'];
  readonly ROZMIAR_SZABLONU_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_STENCIL_SIZE'];
  readonly TYP_OBIEKTU_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGLRenderingContextBase['FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE'];
  readonly NAZWA_OBIEKTU_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGLRenderingContextBase['FRAMEBUFFER_ATTACHMENT_OBJECT_NAME'];
  readonly POZIOM_TEKSTURY_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGLRenderingContextBase['FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL'];
  readonly ŚCIANA_MAPY_SZEŚCIENNEJ_TEKSTURY_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGLRenderingContextBase['FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE'];
  readonly ZAŁĄCZNIK_KOLORU0: WebGLRenderingContextBase['COLOR_ATTACHMENT0'];
  readonly ZAŁĄCZNIK_GŁĘBI: WebGLRenderingContextBase['DEPTH_ATTACHMENT'];
  readonly ZAŁĄCZNIK_SZABLONU: WebGLRenderingContextBase['STENCIL_ATTACHMENT'];
  readonly ZAŁĄCZNIK_GŁĘBI_SZABLONU: WebGLRenderingContextBase['DEPTH_STENCIL_ATTACHMENT'];
  readonly BRAK: WebGLRenderingContextBase['NONE'];
  readonly BUFOR_RAMKI_KOMPLETNY: WebGLRenderingContextBase['FRAMEBUFFER_COMPLETE'];
  readonly NIEKOMPLETNY_ZAŁĄCZNIK_BUFORA_RAMKI: WebGLRenderingContextBase['FRAMEBUFFER_INCOMPLETE_ATTACHMENT'];
  readonly NIEKOMPLETNY_BRAK_ZAŁĄCZNIKA_BUFORA_RAMKI: WebGLRenderingContextBase['FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT'];
  readonly NIEKOMPLETNE_WYMIARY_BUFORA_RAMKI: WebGLRenderingContextBase['FRAMEBUFFER_INCOMPLETE_DIMENSIONS'];
  readonly BUFOR_RAMKI_NIEOBSŁUGIWANY: WebGLRenderingContextBase['FRAMEBUFFER_UNSUPPORTED'];
  readonly DOWIĄZANIE_BUFORA_RAMKI: WebGLRenderingContextBase['FRAMEBUFFER_BINDING'];
  readonly DOWIĄZANIE_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['RENDERBUFFER_BINDING'];
  readonly MAKS_ROZMIAR_BUFORA_RENDEROWANIA: WebGLRenderingContextBase['MAX_RENDERBUFFER_SIZE'];
  readonly NIEPOPRAWNA_OPERACJA_BUFORA_RAMKI: WebGLRenderingContextBase['INVALID_FRAMEBUFFER_OPERATION'];
  readonly ODBICIE_Y_PRZY_ROZPAKOWYWANIU_WEBGL: WebGLRenderingContextBase['UNPACK_FLIP_Y_WEBGL'];
  readonly MNOŻENIE_PRZEZ_ALFĘ_PRZY_ROZPAKOWYWANIU_WEBGL: WebGLRenderingContextBase['UNPACK_PREMULTIPLY_ALPHA_WEBGL'];
  readonly UTRACONY_KONTEKST_WEBGL: WebGLRenderingContextBase['CONTEXT_LOST_WEBGL'];
  readonly KONWERSJA_PRZESTRZENI_KOLORÓW_PRZY_ROZPAKOWYWANIU_WEBGL: WebGLRenderingContextBase['UNPACK_COLORSPACE_CONVERSION_WEBGL'];
  readonly DOMYŚLNE_PRZEGLĄDARKI_WEBGL: WebGLRenderingContextBase['BROWSER_DEFAULT_WEBGL'];
}
interface WebGLRenderingContextOverloads {
  ustawDaneBufora: WebGLRenderingContextOverloads['bufferData'];
  ustawCzęśćDanychBufora: WebGLRenderingContextOverloads['bufferSubData'];
  załadujSkompresowanyObrazTekstury2D: WebGLRenderingContextOverloads['compressedTexImage2D'];
  załadujSkompresowanyPodobrazTekstury2D: WebGLRenderingContextOverloads['compressedTexSubImage2D'];
  odczytajPiksele: WebGLRenderingContextOverloads['readPixels'];
  załadujObrazTekstury2D: WebGLRenderingContextOverloads['texImage2D'];
  załadujPodobrazTekstury2D: WebGLRenderingContextOverloads['texSubImage2D'];
  ustawUniform1fv: WebGLRenderingContextOverloads['uniform1fv'];
  ustawUniform1iv: WebGLRenderingContextOverloads['uniform1iv'];
  ustawUniform2fv: WebGLRenderingContextOverloads['uniform2fv'];
  ustawUniform2iv: WebGLRenderingContextOverloads['uniform2iv'];
  ustawUniform3fv: WebGLRenderingContextOverloads['uniform3fv'];
  ustawUniform3iv: WebGLRenderingContextOverloads['uniform3iv'];
  ustawUniform4fv: WebGLRenderingContextOverloads['uniform4fv'];
  ustawUniform4iv: WebGLRenderingContextOverloads['uniform4iv'];
  ustawUniformMacierz2fv: WebGLRenderingContextOverloads['uniformMatrix2fv'];
  ustawUniformMacierz3fv: WebGLRenderingContextOverloads['uniformMatrix3fv'];
  ustawUniformMacierz4fv: WebGLRenderingContextOverloads['uniformMatrix4fv'];
}
interface WebGLShaderPrecisionFormat {
  readonly precyzja: WebGLShaderPrecisionFormat['precision'];
  readonly maksZakres: WebGLShaderPrecisionFormat['rangeMax'];
  readonly minZakres: WebGLShaderPrecisionFormat['rangeMin'];
}
interface WebSocket {
  typBinarny: WebSocket['binaryType'];
  readonly ilośćZbuforowanychDanych: WebSocket['bufferedAmount'];
  readonly rozszerzenia: WebSocket['extensions'];
  przyZamknięciu: WebSocket['onclose'];
  przyBłędzie: WebSocket['onerror'];
  przyWiadomości: WebSocket['onmessage'];
  przyOtwarciu: WebSocket['onopen'];
  readonly protokół: WebSocket['protocol'];
  readonly stanGotowości: WebSocket['readyState'];
  zamknij: WebSocket['close'];
  nadaj: WebSocket['send'];
  readonly ŁĄCZENIE: WebSocket['CONNECTING'];
  readonly OTWARTE: WebSocket['OPEN'];
  readonly ZAMYKANIE: WebSocket['CLOSING'];
  readonly ZAMKNIĘTE: WebSocket['CLOSED'];
}
interface WebTransport {
  // @tłumaczy closed
  readonly zamknięty: Promise<(WebTransportCloseInfo & polskie.Wy_WebTransportCloseInfo)>;
  readonly datagramy: WebTransport['datagrams'];
  readonly przychodząceStrumienieDwukierunkowe: WebTransport['incomingBidirectionalStreams'];
  readonly przychodząceStrumienieJednokierunkowe: WebTransport['incomingUnidirectionalStreams'];
  readonly gotowość: WebTransport['ready'];
  // @tłumaczy close
  zamknij(closeInfo?: (WebTransportCloseInfo | polskie.We_WebTransportCloseInfo)): void;
  // @tłumaczy createBidirectionalStream
  utwórzStrumieńDwukierunkowy(options?: (WebTransportSendStreamOptions | polskie.We_WebTransportSendStreamOptions)): Promise<WebTransportBidirectionalStream>;
  // @tłumaczy createUnidirectionalStream
  utwórzStrumieńJednokierunkowy(options?: (WebTransportSendStreamOptions | polskie.We_WebTransportSendStreamOptions)): Promise<WritableStream>;
}
interface WebTransportBidirectionalStream {
  readonly czytelny: WebTransportBidirectionalStream['readable'];
  readonly zapisywalne: WebTransportBidirectionalStream['writable'];
}
interface WebTransportDatagramDuplexStream {
  limitDanychPrzychodzących: WebTransportDatagramDuplexStream['incomingHighWaterMark'];
  maksWiekDanychPrzychodzących: WebTransportDatagramDuplexStream['incomingMaxAge'];
  readonly maksRozmiarDatagramu: WebTransportDatagramDuplexStream['maxDatagramSize'];
  limitDanychWychodzących: WebTransportDatagramDuplexStream['outgoingHighWaterMark'];
  maksWiekDanychWychodzących: WebTransportDatagramDuplexStream['outgoingMaxAge'];
  readonly czytelny: WebTransportDatagramDuplexStream['readable'];
  readonly zapisywalne: WebTransportDatagramDuplexStream['writable'];
}
interface WebTransportError {
  readonly źródło: WebTransportError['source'];
  readonly kodBłęduStrumienia: WebTransportError['streamErrorCode'];
}
interface WheelEvent {
  readonly trybDelty: WheelEvent['deltaMode'];
  readonly DELTA_DOM_W_PIKSELACH: WheelEvent['DOM_DELTA_PIXEL'];
  readonly DELTA_DOM_W_WIERSZACH: WheelEvent['DOM_DELTA_LINE'];
  readonly DELTA_DOM_W_STRONACH: WheelEvent['DOM_DELTA_PAGE'];
}
interface Window {
  readonly informacjeOKliencie: Window['clientInformation'];
  readonly zamknięty: Window['closed'];
  readonly magazynCiasteczek: Window['cookieStore'];
  readonly elementyNiestandardowe: Window['customElements'];
  readonly stosunekPikseliUrządzenia: Window['devicePixelRatio'];
  readonly dokument: Window['document'];
  readonly zdarzenie: Window['event'];
  readonly pamięćZewnętrzna: Window['external'];
  readonly elementRamki: Window['frameElement'];
  readonly ramki: Window['frames'];
  readonly rozmiar: Window['length'];
  readonly pasekAdresu: Window['locationbar'];
  readonly pasekMenu: Window['menubar'];
  nazwa: Window['name'];
  przyRuchuUrządzenia: Window['ondevicemotion'];
  przyOrientacjiUrządzenia: Window['ondeviceorientation'];
  przyBezwzględnejOrientacjiUrządzenia: Window['ondeviceorientationabsolute'];
  przyZmianieOrientacji: Window['onorientationchange'];
  oknoOtwierające: Window['opener'];
  readonly orientacja: Window['orientation'];
  readonly klasterAgentówPochodzenia: Window['originAgentCluster'];
  readonly zewnętrznaWysokość: Window['outerHeight'];
  readonly zewnętrznaSzerokość: Window['outerWidth'];
  readonly przesunięcieStronyX: Window['pageXOffset'];
  readonly przesunięcieStronyY: Window['pageYOffset'];
  readonly nadrzędny: Window['parent'];
  readonly pasekOsobisty: Window['personalbar'];
  readonly ekran: Window['screen'];
  readonly lewaKrawędźNaEkranie: Window['screenLeft'];
  readonly górnaKrawędźNaEkranie: Window['screenTop'];
  readonly pozycjaNaEkranieX: Window['screenX'];
  readonly pozycjaNaEkranieY: Window['screenY'];
  readonly przewinięcieX: Window['scrollX'];
  readonly przewinięcieY: Window['scrollY'];
  readonly paskiPrzewijania: Window['scrollbars'];
  readonly ja: Window['self'];
  readonly syntezaMowy: Window['speechSynthesis'];
  readonly pasekStanu: Window['statusbar'];
  readonly pasekNarzędzi: Window['toolbar'];
  readonly góra: Window['top'];
  readonly wizualnyObszarWidoku: Window['visualViewport'];
  readonly okno: Window['window'];
  usuńFokus: Window['blur'];
  anulujZwrotnąBezczynności: Window['cancelIdleCallback'];
  przechwytujZdarzenia: Window['captureEvents'];
  ustawFokus: Window['focus'];
  pobierzZaznaczenie: Window['getSelection'];
  dopasujZapytanieMedialne: Window['matchMedia'];
  przesuńOkienkoO: Window['moveBy'];
  przesuńDo: Window['moveTo'];
  // @tłumaczy postMessage
  wyślijWiadomość(message: any, targetOrigin: string, transfer?: Transferable[]): void;
  wyślijWiadomość(message: any, options?: (WindowPostMessageOptions | polskie.We_WindowPostMessageOptions)): void;
  drukuj: Window['print'];
  zwolnijZdarzenia: Window['releaseEvents'];
  // @tłumaczy requestIdleCallback
  zaplanujNaCzasBezczynności(callback: IdleRequestCallback, options?: (IdleRequestOptions | polskie.We_IdleRequestOptions)): number;
  zmieńRozmiarO: Window['resizeBy'];
  zmieńRozmiarDo: Window['resizeTo'];
  // @tłumaczy scroll
  przewiń(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;
  przewiń(x: number, y: number): void;
  zatrzymaj: Window['stop'];
}
interface WindowEventHandlers {
  poDrukowaniu: WindowEventHandlers['onafterprint'];
  przedWydrukiem: WindowEventHandlers['onbeforeprint'];
  przedOpuszczeniem: WindowEventHandlers['onbeforeunload'];
  przyPodłączeniuKontroleraGier: WindowEventHandlers['ongamepadconnected'];
  przyOdłączeniuKontroleraGier: WindowEventHandlers['ongamepaddisconnected'];
  przyZmianieFragmentuAdresu: WindowEventHandlers['onhashchange'];
  przyZmianieJęzyka: WindowEventHandlers['onlanguagechange'];
  przyWiadomości: WindowEventHandlers['onmessage'];
  przyBłędzieWiadomości: WindowEventHandlers['onmessageerror'];
  przyUtraciePołączenia: WindowEventHandlers['onoffline'];
  przyPrzywróceniuPołączenia: WindowEventHandlers['ononline'];
  przyUkryciuStrony: WindowEventHandlers['onpagehide'];
  przyOdsłonięciuStrony: WindowEventHandlers['onpagereveal'];
  przyPokazaniuStrony: WindowEventHandlers['onpageshow'];
  przyPodmianieStrony: WindowEventHandlers['onpageswap'];
  przyZmianieWpisuHistorii: WindowEventHandlers['onpopstate'];
  przyObsłużeniuOdrzucenia: WindowEventHandlers['onrejectionhandled'];
  przyZmianiePamięci: WindowEventHandlers['onstorage'];
  przyNieobsłużonymOdrzuceniu: WindowEventHandlers['onunhandledrejection'];
  przyOpuszczeniu: WindowEventHandlers['onunload'];
}
interface WindowLocalStorage {
  readonly pamięćLokalna: WindowLocalStorage['localStorage'];
}
interface WindowOrWorkerGlobalScope {
  readonly pamięciPodręczne: WindowOrWorkerGlobalScope['caches'];
  readonly izolowanyMiędzyźródłowo: WindowOrWorkerGlobalScope['crossOriginIsolated'];
  readonly kryptografia: WindowOrWorkerGlobalScope['crypto'];
  readonly bazaIndeksowana: WindowOrWorkerGlobalScope['indexedDB'];
  readonly czyBezpiecznyKontekst: WindowOrWorkerGlobalScope['isSecureContext'];
  readonly pochodzenie: WindowOrWorkerGlobalScope['origin'];
  readonly wydajność: WindowOrWorkerGlobalScope['performance'];
  zBase64: WindowOrWorkerGlobalScope['atob'];
  naBase64: WindowOrWorkerGlobalScope['btoa'];
  wyczyśćInterwał: WindowOrWorkerGlobalScope['clearInterval'];
  wyczyśćLimitCzasu: WindowOrWorkerGlobalScope['clearTimeout'];
  // @tłumaczy createImageBitmap
  utwórzBitmapęObrazu(image: ImageBitmapSource, options?: (ImageBitmapOptions | polskie.We_ImageBitmapOptions)): Promise<ImageBitmap>;
  utwórzBitmapęObrazu(image: ImageBitmapSource, sx: number, sy: number, sw: number, sh: number, options?: (ImageBitmapOptions | polskie.We_ImageBitmapOptions)): Promise<ImageBitmap>;
  // @tłumaczy fetch
  pobierzZasób(input: RequestInfo | URL, init?: (RequestInit | polskie.We_RequestInit)): Promise<Response>;
  dodajMikrozadanie: WindowOrWorkerGlobalScope['queueMicrotask'];
  zgłośBłąd: WindowOrWorkerGlobalScope['reportError'];
  ustawInterwał: WindowOrWorkerGlobalScope['setInterval'];
  ustawLimitCzasu: WindowOrWorkerGlobalScope['setTimeout'];
  // @tłumaczy structuredClone
  sklonujStrukturę<T = any>(value: T, options?: (StructuredSerializeOptions | polskie.We_StructuredSerializeOptions)): T;
}
interface WindowSessionStorage {
  readonly pamięćSesji: WindowSessionStorage['sessionStorage'];
}
interface Worker {
  // @tłumaczy postMessage
  wyślijWiadomość(message: any, transfer: Transferable[]): void;
  wyślijWiadomość(message: any, options?: (StructuredSerializeOptions | polskie.We_StructuredSerializeOptions)): void;
  zakończDziałanie: Worker['terminate'];
}
interface Worklet {
  // @tłumaczy addModule
  dodajModuł(moduleURL: string | URL, options?: (WorkletOptions | polskie.We_WorkletOptions)): Promise<void>;
}
interface WritableStream<W = any> {
  readonly zajęty: WritableStream<W>['locked'];
  przerwij: WritableStream<W>['abort'];
  zamknij: WritableStream<W>['close'];
  pobierzPisarza: WritableStream<W>['getWriter'];
}
interface WritableStreamDefaultController {
  readonly sygnał: WritableStreamDefaultController['signal'];
  błąd: WritableStreamDefaultController['error'];
}
interface WritableStreamDefaultWriter<W = any> {
  readonly zamknięty: WritableStreamDefaultWriter<W>['closed'];
  readonly pożądanyRozmiar: WritableStreamDefaultWriter<W>['desiredSize'];
  readonly gotowość: WritableStreamDefaultWriter<W>['ready'];
  przerwij: WritableStreamDefaultWriter<W>['abort'];
  zamknij: WritableStreamDefaultWriter<W>['close'];
  oddajBlokadę: WritableStreamDefaultWriter<W>['releaseLock'];
  zapisz: WritableStreamDefaultWriter<W>['write'];
}
interface XMLHttpRequest {
  przyZmianieStanuGotowości: XMLHttpRequest['onreadystatechange'];
  readonly stanGotowości: XMLHttpRequest['readyState'];
  readonly odpowiedź: XMLHttpRequest['response'];
  readonly tekstOdpowiedzi: XMLHttpRequest['responseText'];
  typOdpowiedzi: XMLHttpRequest['responseType'];
  readonly urlOdpowiedzi: XMLHttpRequest['responseURL'];
  readonly xmlOdpowiedzi: XMLHttpRequest['responseXML'];
  readonly tekstStatusu: XMLHttpRequest['statusText'];
  limitCzasu: XMLHttpRequest['timeout'];
  readonly wysyłanie: XMLHttpRequest['upload'];
  zDanymiUwierzytelniającymi: XMLHttpRequest['withCredentials'];
  przerwij: XMLHttpRequest['abort'];
  pobierzWszystkieNagłówkiOdpowiedzi: XMLHttpRequest['getAllResponseHeaders'];
  pobierzNagłówekOdpowiedzi: XMLHttpRequest['getResponseHeader'];
  otwórz: XMLHttpRequest['open'];
  nadpiszTypMIME: XMLHttpRequest['overrideMimeType'];
  nadaj: XMLHttpRequest['send'];
  ustawNagłówekŻądania: XMLHttpRequest['setRequestHeader'];
  readonly NIEWYSŁANE: XMLHttpRequest['UNSENT'];
  readonly OTWARTO: XMLHttpRequest['OPENED'];
  readonly ODEBRANO_NAGŁÓWKI: XMLHttpRequest['HEADERS_RECEIVED'];
  readonly ŁADOWANIE: XMLHttpRequest['LOADING'];
  readonly GOTOWE: XMLHttpRequest['DONE'];
}
interface XMLHttpRequestEventTarget {
  gdyPrzerwano: XMLHttpRequestEventTarget['onabort'];
  przyBłędzie: XMLHttpRequestEventTarget['onerror'];
  przyZaładowaniu: XMLHttpRequestEventTarget['onload'];
  przyKońcuŁadowania: XMLHttpRequestEventTarget['onloadend'];
  przyPoczątkuŁadowania: XMLHttpRequestEventTarget['onloadstart'];
  przyPostępie: XMLHttpRequestEventTarget['onprogress'];
  przyLimicieCzasu: XMLHttpRequestEventTarget['ontimeout'];
}
interface XMLSerializer {
  zserializujDoCiągu: XMLSerializer['serializeToString'];
}
interface XPathEvaluatorBase {
  utwórzWyrażenie: XPathEvaluatorBase['createExpression'];
  utwórzRozpoznawaczPrzestrzeniNazw: XPathEvaluatorBase['createNSResolver'];
  oblicz: XPathEvaluatorBase['evaluate'];
}
interface XPathExpression {
  oblicz: XPathExpression['evaluate'];
}
interface XPathResult {
  readonly wartośćLogiczna: XPathResult['booleanValue'];
  readonly niepoprawnyStanIteratora: XPathResult['invalidIteratorState'];
  readonly wartośćLiczbowa: XPathResult['numberValue'];
  readonly typWyniku: XPathResult['resultType'];
  readonly wartośćPojedynczegoWęzła: XPathResult['singleNodeValue'];
  readonly długośćMigawki: XPathResult['snapshotLength'];
  readonly wartośćCiągu: XPathResult['stringValue'];
  iterujDalej: XPathResult['iterateNext'];
  elementMigawki: XPathResult['snapshotItem'];
  readonly DOWOLNY_TYP: XPathResult['ANY_TYPE'];
  readonly TYP_LICZBOWY: XPathResult['NUMBER_TYPE'];
  readonly TYP_CIĄGU: XPathResult['STRING_TYPE'];
  readonly TYP_LOGICZNY: XPathResult['BOOLEAN_TYPE'];
  readonly TYP_ITERATORA_NIEUPORZĄDKOWANYCH_WĘZŁÓW: XPathResult['UNORDERED_NODE_ITERATOR_TYPE'];
  readonly TYP_ITERATORA_UPORZĄDKOWANYCH_WĘZŁÓW: XPathResult['ORDERED_NODE_ITERATOR_TYPE'];
  readonly TYP_MIGAWKI_NIEUPORZĄDKOWANYCH_WĘZŁÓW: XPathResult['UNORDERED_NODE_SNAPSHOT_TYPE'];
  readonly TYP_MIGAWKI_UPORZĄDKOWANYCH_WĘZŁÓW: XPathResult['ORDERED_NODE_SNAPSHOT_TYPE'];
  readonly TYP_DOWOLNEGO_NIEUPORZĄDKOWANEGO_WĘZŁA: XPathResult['ANY_UNORDERED_NODE_TYPE'];
  readonly TYP_PIERWSZEGO_UPORZĄDKOWANEGO_WĘZŁA: XPathResult['FIRST_ORDERED_NODE_TYPE'];
}
interface XSLTProcessor {
  wyczyśćParametry: XSLTProcessor['clearParameters'];
  pobierzParametr: XSLTProcessor['getParameter'];
  zaimportujArkuszStylów: XSLTProcessor['importStylesheet'];
  usuńParametr: XSLTProcessor['removeParameter'];
  zresetuj: XSLTProcessor['reset'];
  ustawParametr: XSLTProcessor['setParameter'];
  przekształćNaDokument: XSLTProcessor['transformToDocument'];
  przekształćNaFragment: XSLTProcessor['transformToFragment'];
}
interface Console {
  wypiszDrzewoXML: Console['dirxml'];
  znacznikCzasu: Console['timeStamp'];
}
namespace WebAssembly {
interface Global<T extends ValueType = ValueType> {
  wartość: Global<T>['value'];
}
interface Instance {
  readonly eksporty: Instance['exports'];
}
interface Memory {
  readonly bufor: Memory['buffer'];
  powiększ: Memory['grow'];
}
interface Table {
  readonly rozmiar: Table['length'];
  pobierz: Table['get'];
  powiększ: Table['grow'];
  ustaw: Table['set'];
}
}
namespace CSS {
const wyróżnienia: typeof CSS.highlights;
const ucieknij: typeof CSS.escape;
const bezJednostki: typeof CSS.number;
const procent: typeof CSS.percent;
// @tłumaczy registerProperty
const zarejestrujWłaściwość: {
    (definition: (PropertyDefinition | polskie.We_PropertyDefinition)): void;
  } & typeof CSS.registerProperty;
const obsługuje: typeof CSS.supports;
const obrót: typeof CSS.turn;
}
namespace WebAssembly {
const BłądKompilacji: typeof WebAssembly.CompileError;
// @tłumaczy Global
const GlobalnaWebAssembly: {
    new<T extends WebAssembly.ValueType = WebAssembly.ValueType>(descriptor: (WebAssembly.GlobalDescriptor<T> | polskie.We_WebAssembly_GlobalDescriptor<T>), v?: WebAssembly.ValueTypeMap[T]): WebAssembly.Global<T>;
  } & typeof WebAssembly.Global;
const Instancja: typeof WebAssembly.Instance;
const BłądKonsolidacji: typeof WebAssembly.LinkError;
// @tłumaczy Memory
const PamięćWebAssembly: {
    new(descriptor: (WebAssembly.MemoryDescriptor | polskie.We_WebAssembly_MemoryDescriptor)): WebAssembly.Memory;
  } & typeof WebAssembly.Memory;
// @tłumaczy Module
const Moduł: {
    exports(moduleObject: WebAssembly.Module): (WebAssembly.ModuleExportDescriptor & polskie.Wy_WebAssembly_ModuleExportDescriptor)[];
    imports(moduleObject: WebAssembly.Module): (WebAssembly.ModuleImportDescriptor & polskie.Wy_WebAssembly_ModuleImportDescriptor)[];
  } & typeof WebAssembly.Module;
const BłądWykonania: typeof WebAssembly.RuntimeError;
// @tłumaczy Table
const TabelaWebAssembly: {
    new(descriptor: (WebAssembly.TableDescriptor | polskie.We_WebAssembly_TableDescriptor), value?: any): WebAssembly.Table;
  } & typeof WebAssembly.Table;
const skompiluj: typeof WebAssembly.compile;
const skompilujStrumieniowo: typeof WebAssembly.compileStreaming;
// @tłumaczy instantiate
const utwórzInstancję: {
    (bytes: BufferSource, importObject?: WebAssembly.Imports): Promise<(WebAssembly.WebAssemblyInstantiatedSource & polskie.Wy_WebAssembly_WebAssemblyInstantiatedSource)>;
    (moduleObject: WebAssembly.Module, importObject?: WebAssembly.Imports): Promise<WebAssembly.Instance>;
  } & typeof WebAssembly.instantiate;
// @tłumaczy instantiateStreaming
const utwórzInstancjęStrumieniowo: {
    (source: Response | PromiseLike<Response>, importObject?: WebAssembly.Imports): Promise<(WebAssembly.WebAssemblyInstantiatedSource & polskie.Wy_WebAssembly_WebAssemblyInstantiatedSource)>;
  } & typeof WebAssembly.instantiateStreaming;
const zwaliduj: typeof WebAssembly.validate;
}
namespace polskie {
interface We_Keyframe {
  sposóbSkładania?: Keyframe['composite'];
  wygładzanieRuchu?: Keyframe['easing'];
  przesunięcie?: Keyframe['offset'];
  [klucz: string]: any;
}
interface We_PropertyIndexedKeyframes {
  sposóbSkładania?: PropertyIndexedKeyframes['composite'];
  wygładzanieRuchu?: PropertyIndexedKeyframes['easing'];
  przesunięcie?: PropertyIndexedKeyframes['offset'];
  [klucz: string]: any;
}
interface We_KeyframeAnimationOptions {
  id?: KeyframeAnimationOptions['id'];
  ośCzasu?: KeyframeAnimationOptions['timeline'];
  sposóbSkładania?: KeyframeAnimationOptions['composite'];
  składaniePowtórzeń?: KeyframeAnimationOptions['iterationComposite'];
  pseudoelement?: KeyframeAnimationOptions['pseudoElement'];
  opóźnienie?: KeyframeAnimationOptions['delay'];
  kierunek?: KeyframeAnimationOptions['direction'];
  czasTrwania?: KeyframeAnimationOptions['duration'];
  wygładzanieRuchu?: KeyframeAnimationOptions['easing'];
  opóźnienieKońcowe?: KeyframeAnimationOptions['endDelay'];
  wypełnij?: KeyframeAnimationOptions['fill'];
  początekPowtórzeń?: KeyframeAnimationOptions['iterationStart'];
  liczbaPowtórzeń?: KeyframeAnimationOptions['iterations'];
  prędkośćOdtwarzania?: KeyframeAnimationOptions['playbackRate'];
}
interface We_GetAnimationsOptions {
  poddrzewo?: GetAnimationsOptions['subtree'];
}
interface Wy_ComputedEffectTiming {
  readonly aktywnyCzasTrwania?: ComputedEffectTiming['activeDuration'];
  readonly bieżącePowtórzenie?: ComputedEffectTiming['currentIteration'];
  readonly czasKońcowy?: ComputedEffectTiming['endTime'];
  readonly czasLokalny?: ComputedEffectTiming['localTime'];
  readonly postęp?: ComputedEffectTiming['progress'];
  readonly czasPoczątkowy?: ComputedEffectTiming['startTime'];
  readonly opóźnienie?: ComputedEffectTiming['delay'];
  readonly kierunek?: ComputedEffectTiming['direction'];
  readonly czasTrwania?: ComputedEffectTiming['duration'];
  readonly wygładzanieRuchu?: ComputedEffectTiming['easing'];
  readonly opóźnienieKońcowe?: ComputedEffectTiming['endDelay'];
  readonly wypełnij?: ComputedEffectTiming['fill'];
  readonly początekPowtórzeń?: ComputedEffectTiming['iterationStart'];
  readonly liczbaPowtórzeń?: ComputedEffectTiming['iterations'];
  readonly prędkośćOdtwarzania?: ComputedEffectTiming['playbackRate'];
}
interface Wy_EffectTiming {
  readonly opóźnienie?: EffectTiming['delay'];
  readonly kierunek?: EffectTiming['direction'];
  readonly czasTrwania?: EffectTiming['duration'];
  readonly wygładzanieRuchu?: EffectTiming['easing'];
  readonly opóźnienieKońcowe?: EffectTiming['endDelay'];
  readonly wypełnij?: EffectTiming['fill'];
  readonly początekPowtórzeń?: EffectTiming['iterationStart'];
  readonly liczbaPowtórzeń?: EffectTiming['iterations'];
  readonly prędkośćOdtwarzania?: EffectTiming['playbackRate'];
}
interface We_OptionalEffectTiming {
  opóźnienie?: OptionalEffectTiming['delay'];
  kierunek?: OptionalEffectTiming['direction'];
  czasTrwania?: OptionalEffectTiming['duration'];
  wygładzanieRuchu?: OptionalEffectTiming['easing'];
  opóźnienieKońcowe?: OptionalEffectTiming['endDelay'];
  wypełnij?: OptionalEffectTiming['fill'];
  początekPowtórzeń?: OptionalEffectTiming['iterationStart'];
  liczbaPowtórzeń?: OptionalEffectTiming['iterations'];
  prędkośćOdtwarzania?: OptionalEffectTiming['playbackRate'];
}
interface Wy_AudioTimestamp {
  readonly czasKontekstu?: AudioTimestamp['contextTime'];
  readonly czasWydajności?: AudioTimestamp['performanceTime'];
}
interface We_AudioDataCopyToOptions {
  format?: AudioDataCopyToOptions['format'];
  liczbaKlatek?: AudioDataCopyToOptions['frameCount'];
  przesunięcieKlatki?: AudioDataCopyToOptions['frameOffset'];
  indeksPłaszczyzny: AudioDataCopyToOptions['planeIndex'];
}
interface We_AudioDecoderConfig {
  kodek: AudioDecoderConfig['codec'];
  opis?: AudioDecoderConfig['description'];
  ilośćKanałów: AudioDecoderConfig['numberOfChannels'];
  częstotliwośćPróbkowania: AudioDecoderConfig['sampleRate'];
}
interface Wy_AudioDecoderConfig {
  readonly kodek: AudioDecoderConfig['codec'];
  readonly opis?: AudioDecoderConfig['description'];
  readonly ilośćKanałów: AudioDecoderConfig['numberOfChannels'];
  readonly częstotliwośćPróbkowania: AudioDecoderConfig['sampleRate'];
}
interface We_AudioEncoderConfig {
  przepływność?: AudioEncoderConfig['bitrate'];
  trybPrzepływności?: AudioEncoderConfig['bitrateMode'];
  kodek: AudioEncoderConfig['codec'];
  ilośćKanałów: AudioEncoderConfig['numberOfChannels'];
  opus?: (OpusEncoderConfig | polskie.We_OpusEncoderConfig);
  częstotliwośćPróbkowania: AudioEncoderConfig['sampleRate'];
}
interface Wy_AudioEncoderConfig {
  readonly przepływność?: AudioEncoderConfig['bitrate'];
  readonly trybPrzepływności?: AudioEncoderConfig['bitrateMode'];
  readonly kodek: AudioEncoderConfig['codec'];
  readonly ilośćKanałów: AudioEncoderConfig['numberOfChannels'];
  readonly częstotliwośćPróbkowania: AudioEncoderConfig['sampleRate'];
}
interface We_PeriodicWaveConstraints {
  wyłączNormalizację?: PeriodicWaveConstraints['disableNormalization'];
}
interface Wy_CSSNumericType {
  readonly kąt?: CSSNumericType['angle'];
  readonly elastyczność?: CSSNumericType['flex'];
  readonly częstotliwość?: CSSNumericType['frequency'];
  readonly długość?: CSSNumericType['length'];
  readonly procent?: CSSNumericType['percent'];
  readonly wskazówkaProcentu?: CSSNumericType['percentHint'];
  readonly rozdzielczość?: CSSNumericType['resolution'];
  readonly czas?: CSSNumericType['time'];
}
interface We_CacheQueryOptions {
  ignorujMetodę?: CacheQueryOptions['ignoreMethod'];
  ignorujZapytanie?: CacheQueryOptions['ignoreSearch'];
  ignorujVary?: CacheQueryOptions['ignoreVary'];
}
interface We_MultiCacheQueryOptions {
  nazwaPamięci?: MultiCacheQueryOptions['cacheName'];
  ignorujMetodę?: MultiCacheQueryOptions['ignoreMethod'];
  ignorujZapytanie?: MultiCacheQueryOptions['ignoreSearch'];
  ignorujVary?: MultiCacheQueryOptions['ignoreVary'];
}
interface We_ImageDataSettings {
  przestrzeńKolorów?: ImageDataSettings['colorSpace'];
}
interface We_DOMPointInit {
  w?: DOMPointInit['w'];
  x?: DOMPointInit['x'];
  y?: DOMPointInit['y'];
  współrzędnaZ?: DOMPointInit['z'];
}
interface We_DOMMatrix2DInit {
  a?: DOMMatrix2DInit['a'];
  b?: DOMMatrix2DInit['b'];
  c?: DOMMatrix2DInit['c'];
  d?: DOMMatrix2DInit['d'];
  e?: DOMMatrix2DInit['e'];
  f?: DOMMatrix2DInit['f'];
  m11?: DOMMatrix2DInit['m11'];
  m12?: DOMMatrix2DInit['m12'];
  m21?: DOMMatrix2DInit['m21'];
  m22?: DOMMatrix2DInit['m22'];
  m41?: DOMMatrix2DInit['m41'];
  m42?: DOMMatrix2DInit['m42'];
}
interface We_CanvasRenderingContext2DSettings {
  alfa?: CanvasRenderingContext2DSettings['alpha'];
  przestrzeńKolorów?: CanvasRenderingContext2DSettings['colorSpace'];
  zdesynchronizowany?: CanvasRenderingContext2DSettings['desynchronized'];
  częstyOdczyt?: CanvasRenderingContext2DSettings['willReadFrequently'];
}
interface Wy_CanvasRenderingContext2DSettings {
  readonly alfa?: CanvasRenderingContext2DSettings['alpha'];
  readonly przestrzeńKolorów?: CanvasRenderingContext2DSettings['colorSpace'];
  readonly zdesynchronizowany?: CanvasRenderingContext2DSettings['desynchronized'];
  readonly częstyOdczyt?: CanvasRenderingContext2DSettings['willReadFrequently'];
}
interface We_CookieListItem {
  nazwa?: CookieListItem['name'];
  wartość?: CookieListItem['value'];
}
interface Wy_CookieListItem {
  readonly nazwa?: CookieListItem['name'];
  readonly wartość?: CookieListItem['value'];
}
interface We_CookieStoreDeleteOptions {
  domena?: CookieStoreDeleteOptions['domain'];
  nazwa: CookieStoreDeleteOptions['name'];
  partycjonowane?: CookieStoreDeleteOptions['partitioned'];
  ścieżka?: CookieStoreDeleteOptions['path'];
}
interface We_CookieStoreGetOptions {
  nazwa?: CookieStoreGetOptions['name'];
  adres?: CookieStoreGetOptions['url'];
}
interface Wy_CookieStoreGetOptions {
  readonly nazwa?: CookieStoreGetOptions['name'];
  readonly adres?: CookieStoreGetOptions['url'];
}
interface We_CookieInit {
  domena?: CookieInit['domain'];
  wygasa?: CookieInit['expires'];
  nazwa: CookieInit['name'];
  partycjonowane?: CookieInit['partitioned'];
  ścieżka?: CookieInit['path'];
  taSamaWitryna?: CookieInit['sameSite'];
  wartość: CookieInit['value'];
}
interface We_CredentialCreationOptions {
  kluczPubliczny?: (PublicKeyCredentialCreationOptions | polskie.We_PublicKeyCredentialCreationOptions);
  sygnał?: CredentialCreationOptions['signal'];
}
interface We_CredentialRequestOptions {
  pośredniczenie?: CredentialRequestOptions['mediation'];
  kluczPubliczny?: (PublicKeyCredentialRequestOptions | polskie.We_PublicKeyCredentialRequestOptions);
  sygnał?: CredentialRequestOptions['signal'];
}
interface We_AesKeyAlgorithm {
  długość: AesKeyAlgorithm['length'];
  nazwa: AesKeyAlgorithm['name'];
}
interface Wy_AesKeyAlgorithm {
  readonly długość: AesKeyAlgorithm['length'];
  readonly nazwa: AesKeyAlgorithm['name'];
}
interface Wy_EcKeyAlgorithm {
  readonly nazwanaKrzywa: EcKeyAlgorithm['namedCurve'];
  readonly nazwa: EcKeyAlgorithm['name'];
}
interface Wy_HmacKeyAlgorithm {
  readonly skrót: (KeyAlgorithm & polskie.Wy_KeyAlgorithm);
  readonly długość: HmacKeyAlgorithm['length'];
  readonly nazwa: HmacKeyAlgorithm['name'];
}
interface Wy_RsaHashedKeyAlgorithm {
  readonly skrót: (KeyAlgorithm & polskie.Wy_KeyAlgorithm);
  readonly długośćModułu: RsaHashedKeyAlgorithm['modulusLength'];
  readonly wykładnikPubliczny: RsaHashedKeyAlgorithm['publicExponent'];
  readonly nazwa: RsaHashedKeyAlgorithm['name'];
}
interface Wy_RsaKeyAlgorithm {
  readonly długośćModułu: RsaKeyAlgorithm['modulusLength'];
  readonly wykładnikPubliczny: RsaKeyAlgorithm['publicExponent'];
  readonly nazwa: RsaKeyAlgorithm['name'];
}
interface Wy_KeyAlgorithm {
  readonly nazwa: KeyAlgorithm['name'];
}
interface We_ElementDefinitionOptions {
  rozszerza?: ElementDefinitionOptions['extends'];
}
interface We_DOMMatrixInit {
  czy2D?: DOMMatrixInit['is2D'];
  m13?: DOMMatrixInit['m13'];
  m14?: DOMMatrixInit['m14'];
  m23?: DOMMatrixInit['m23'];
  m24?: DOMMatrixInit['m24'];
  m31?: DOMMatrixInit['m31'];
  m32?: DOMMatrixInit['m32'];
  m33?: DOMMatrixInit['m33'];
  m34?: DOMMatrixInit['m34'];
  m43?: DOMMatrixInit['m43'];
  m44?: DOMMatrixInit['m44'];
  a?: DOMMatrixInit['a'];
  b?: DOMMatrixInit['b'];
  c?: DOMMatrixInit['c'];
  d?: DOMMatrixInit['d'];
  e?: DOMMatrixInit['e'];
  f?: DOMMatrixInit['f'];
  m11?: DOMMatrixInit['m11'];
  m12?: DOMMatrixInit['m12'];
  m21?: DOMMatrixInit['m21'];
  m22?: DOMMatrixInit['m22'];
  m41?: DOMMatrixInit['m41'];
  m42?: DOMMatrixInit['m42'];
}
interface Wy_DeviceMotionEventAcceleration {
  readonly współrzędnaZ: DeviceMotionEventAcceleration['z'];
}
interface Wy_DeviceMotionEventRotationRate {
  readonly alfa: DeviceMotionEventRotationRate['alpha'];
}
interface We_CaretPositionFromPointOptions {
  korzenieCienia?: CaretPositionFromPointOptions['shadowRoots'];
}
interface We_ElementCreationOptions {
  rejestrElementówNiestandardowych?: ElementCreationOptions['customElementRegistry'];
  takiSam?: ElementCreationOptions['is'];
}
interface We_ImportNodeOptions {
  rejestrElementówNiestandardowych?: ImportNodeOptions['customElementRegistry'];
  tylkoSam?: ImportNodeOptions['selfOnly'];
}
interface We_StartViewTransitionOptions {
  typy?: StartViewTransitionOptions['types'];
  zaktualizuj?: StartViewTransitionOptions['update'];
}
interface We_ShadowRootInit {
  możnaKlonować?: ShadowRootInit['clonable'];
  rejestrElementówNiestandardowych?: ShadowRootInit['customElementRegistry'];
  delegujeFokus?: ShadowRootInit['delegatesFocus'];
  tryb: ShadowRootInit['mode'];
  serializowalny?: ShadowRootInit['serializable'];
  przydziałSzczelin?: ShadowRootInit['slotAssignment'];
}
interface We_CheckVisibilityOptions {
  sprawdźKrycie?: CheckVisibilityOptions['checkOpacity'];
  sprawdźWidocznośćCSS?: CheckVisibilityOptions['checkVisibilityCSS'];
  automatycznaWidocznośćTreści?: CheckVisibilityOptions['contentVisibilityAuto'];
  właściwośćKrycia?: CheckVisibilityOptions['opacityProperty'];
  właściwośćWidoczności?: CheckVisibilityOptions['visibilityProperty'];
}
interface We_GetHTMLOptions {
  serializowalneKorzenieCienia?: GetHTMLOptions['serializableShadowRoots'];
  korzenieCienia?: GetHTMLOptions['shadowRoots'];
}
interface We_FullscreenOptions {
  interfejsNawigacji?: FullscreenOptions['navigationUI'];
}
interface We_PointerLockOptions {
  ruchBezKorekty?: PointerLockOptions['unadjustedMovement'];
}
interface We_ScrollToOptions {
  lewo?: ScrollToOptions['left'];
  góra?: ScrollToOptions['top'];
  zachowanie?: ScrollToOptions['behavior'];
}
interface We_ScrollIntoViewOptions {
  wBloku?: ScrollIntoViewOptions['block'];
  wWierszu?: ScrollIntoViewOptions['inline'];
  zachowanie?: ScrollIntoViewOptions['behavior'];
}
interface We_ValidityStateFlags {
  błędneDaneWejściowe?: ValidityStateFlags['badInput'];
  błądNiestandardowy?: ValidityStateFlags['customError'];
  niezgodnyZWzorcem?: ValidityStateFlags['patternMismatch'];
  powyżejZakresu?: ValidityStateFlags['rangeOverflow'];
  poniżejZakresu?: ValidityStateFlags['rangeUnderflow'];
  niezgodnyZKrokiem?: ValidityStateFlags['stepMismatch'];
  zbytDługi?: ValidityStateFlags['tooLong'];
  zbytKrótki?: ValidityStateFlags['tooShort'];
  niezgodnyTyp?: ValidityStateFlags['typeMismatch'];
  brakWartości?: ValidityStateFlags['valueMissing'];
}
interface We_FileSystemFlags {
  utwórz?: FileSystemFlags['create'];
  wyłączność?: FileSystemFlags['exclusive'];
}
interface We_FileSystemGetDirectoryOptions {
  utwórz?: FileSystemGetDirectoryOptions['create'];
}
interface We_FileSystemGetFileOptions {
  utwórz?: FileSystemGetFileOptions['create'];
}
interface We_FileSystemRemoveOptions {
  rekurencyjnie?: FileSystemRemoveOptions['recursive'];
}
interface We_FileSystemCreateWritableOptions {
  zachowajIstniejąceDane?: FileSystemCreateWritableOptions['keepExistingData'];
}
interface We_WriteParams {
  dane?: WriteParams['data'];
  pozycja?: WriteParams['position'];
  rozmiar?: WriteParams['size'];
  typ: WriteParams['type'];
}
interface We_GamepadEffectParameters {
  czasTrwania?: GamepadEffectParameters['duration'];
  lewySpust?: GamepadEffectParameters['leftTrigger'];
  prawySpust?: GamepadEffectParameters['rightTrigger'];
  opóźnienieStartu?: GamepadEffectParameters['startDelay'];
  siłaMocna?: GamepadEffectParameters['strongMagnitude'];
  siłaSłaba?: GamepadEffectParameters['weakMagnitude'];
}
interface We_PositionOptions {
  wysokaDokładność?: PositionOptions['enableHighAccuracy'];
  maksWiek?: PositionOptions['maximumAge'];
  limitCzasu?: PositionOptions['timeout'];
}
interface We_ImageBitmapRenderingContextSettings {
  alfa?: ImageBitmapRenderingContextSettings['alpha'];
}
interface We_WebGLContextAttributes {
  alfa?: WebGLContextAttributes['alpha'];
  wygładzanieKrawędzi?: WebGLContextAttributes['antialias'];
  głębia?: WebGLContextAttributes['depth'];
  zdesynchronizowany?: WebGLContextAttributes['desynchronized'];
  niepowodzeniePrzyDużejUtracieWydajności?: WebGLContextAttributes['failIfMajorPerformanceCaveat'];
  preferencjaZużyciaEnergii?: WebGLContextAttributes['powerPreference'];
  alfaWstępniePomnożona?: WebGLContextAttributes['premultipliedAlpha'];
  zachowajBuforRysowania?: WebGLContextAttributes['preserveDrawingBuffer'];
  szablonowanie?: WebGLContextAttributes['stencil'];
}
interface Wy_WebGLContextAttributes {
  readonly alfa?: WebGLContextAttributes['alpha'];
  readonly wygładzanieKrawędzi?: WebGLContextAttributes['antialias'];
  readonly głębia?: WebGLContextAttributes['depth'];
  readonly zdesynchronizowany?: WebGLContextAttributes['desynchronized'];
  readonly niepowodzeniePrzyDużejUtracieWydajności?: WebGLContextAttributes['failIfMajorPerformanceCaveat'];
  readonly preferencjaZużyciaEnergii?: WebGLContextAttributes['powerPreference'];
  readonly alfaWstępniePomnożona?: WebGLContextAttributes['premultipliedAlpha'];
  readonly zachowajBuforRysowania?: WebGLContextAttributes['preserveDrawingBuffer'];
  readonly szablonowanie?: WebGLContextAttributes['stencil'];
}
interface We_FocusOptions {
  bezPrzewijania?: FocusOptions['preventScroll'];
}
interface We_AssignedNodesOptions {
  spłaszcz?: AssignedNodesOptions['flatten'];
}
interface Wy_VideoFrameCallbackMetadata {
  readonly czasPrzechwycenia?: VideoFrameCallbackMetadata['captureTime'];
  readonly oczekiwanyCzasWyświetlenia: VideoFrameCallbackMetadata['expectedDisplayTime'];
  readonly wysokość: VideoFrameCallbackMetadata['height'];
  readonly czasMediów: VideoFrameCallbackMetadata['mediaTime'];
  readonly czasPrezentacji: VideoFrameCallbackMetadata['presentationTime'];
  readonly wyświetloneKlatki: VideoFrameCallbackMetadata['presentedFrames'];
  readonly czasTrwaniaPrzetwarzania?: VideoFrameCallbackMetadata['processingDuration'];
  readonly czasOdebrania?: VideoFrameCallbackMetadata['receiveTime'];
  readonly znacznikCzasuRTP?: VideoFrameCallbackMetadata['rtpTimestamp'];
  readonly szerokość: VideoFrameCallbackMetadata['width'];
}
interface We_IDBObjectStoreParameters {
  autoinkrementacja?: IDBObjectStoreParameters['autoIncrement'];
  ścieżkaKlucza?: IDBObjectStoreParameters['keyPath'];
}
interface We_IDBTransactionOptions {
  trwałość?: IDBTransactionOptions['durability'];
}
interface Wy_IDBDatabaseInfo {
  readonly nazwa?: IDBDatabaseInfo['name'];
  readonly wersja?: IDBDatabaseInfo['version'];
}
interface We_IDBIndexParameters {
  wieloWpisowy?: IDBIndexParameters['multiEntry'];
  unikalny?: IDBIndexParameters['unique'];
}
interface Wy_PhotoCapabilities {
  readonly trybDoświetlenia?: PhotoCapabilities['fillLightMode'];
  readonly wysokośćObrazu?: (MediaSettingsRange & polskie.Wy_MediaSettingsRange);
  readonly szerokośćObrazu?: (MediaSettingsRange & polskie.Wy_MediaSettingsRange);
  readonly redukcjaCzerwonychOczu?: PhotoCapabilities['redEyeReduction'];
}
interface We_PhotoSettings {
  trybDoświetlenia?: PhotoSettings['fillLightMode'];
  wysokośćObrazu?: PhotoSettings['imageHeight'];
  szerokośćObrazu?: PhotoSettings['imageWidth'];
  redukcjaCzerwonychOczu?: PhotoSettings['redEyeReduction'];
}
interface Wy_PhotoSettings {
  readonly trybDoświetlenia?: PhotoSettings['fillLightMode'];
  readonly wysokośćObrazu?: PhotoSettings['imageHeight'];
  readonly szerokośćObrazu?: PhotoSettings['imageWidth'];
  readonly redukcjaCzerwonychOczu?: PhotoSettings['redEyeReduction'];
}
interface We_ImageDecodeOptions {
  tylkoPełneKlatki?: ImageDecodeOptions['completeFramesOnly'];
  indeksKlatki?: ImageDecodeOptions['frameIndex'];
}
interface Wy_ImageDecodeResult {
  readonly kompletny: ImageDecodeResult['complete'];
  readonly obraz: ImageDecodeResult['image'];
}
interface Wy_MediaTrackCapabilities {
  readonly proporcje?: (DoubleRange & polskie.Wy_DoubleRange);
  readonly automatycznaRegulacjaWzmocnienia?: MediaTrackCapabilities['autoGainControl'];
  readonly rozmycieTła?: MediaTrackCapabilities['backgroundBlur'];
  readonly liczbaKanałów?: (ULongRange & polskie.Wy_ULongRange);
  readonly identyfikatorUrządzenia?: MediaTrackCapabilities['deviceId'];
  readonly powierzchniaWyświetlania?: MediaTrackCapabilities['displaySurface'];
  readonly usuwanieEcha?: MediaTrackCapabilities['echoCancellation'];
  readonly trybSkierowaniaKamery?: MediaTrackCapabilities['facingMode'];
  readonly częstotliwośćKlatek?: (DoubleRange & polskie.Wy_DoubleRange);
  readonly identyfikatorGrupy?: MediaTrackCapabilities['groupId'];
  readonly wysokość?: (ULongRange & polskie.Wy_ULongRange);
  readonly tłumienieSzumów?: MediaTrackCapabilities['noiseSuppression'];
  readonly częstotliwośćPróbkowania?: (ULongRange & polskie.Wy_ULongRange);
  readonly rozmiarPróbki?: (ULongRange & polskie.Wy_ULongRange);
  readonly szerokość?: (ULongRange & polskie.Wy_ULongRange);
}
interface Wy_ComputedKeyframe {
  readonly sposóbSkładania: ComputedKeyframe['composite'];
  readonly obliczonePrzesunięcie: ComputedKeyframe['computedOffset'];
  readonly wygładzanieRuchu: ComputedKeyframe['easing'];
  readonly przesunięcie: ComputedKeyframe['offset'];
  [klucz: string]: any;
}
interface Wy_LockManagerSnapshot {
  readonly przytrzymywane?: (LockInfo & polskie.Wy_LockInfo)[];
  readonly oczekujące?: (LockInfo & polskie.Wy_LockInfo)[];
}
interface We_LockOptions {
  jeśliDostępna?: LockOptions['ifAvailable'];
  tryb?: LockOptions['mode'];
  sygnał?: LockOptions['signal'];
  przejmij?: LockOptions['steal'];
}
interface We_MediaDecodingConfiguration {
  konfiguracjaSystemuKluczy?: (MediaCapabilitiesKeySystemConfiguration | polskie.We_MediaCapabilitiesKeySystemConfiguration);
  typ: MediaDecodingConfiguration['type'];
  dźwięk?: (AudioConfiguration | polskie.We_AudioConfiguration);
  wideo?: (VideoConfiguration | polskie.We_VideoConfiguration);
}
interface Wy_MediaCapabilitiesDecodingInfo {
  readonly dostępDoSystemuKluczy: MediaCapabilitiesDecodingInfo['keySystemAccess'];
  readonly energooszczędne: MediaCapabilitiesDecodingInfo['powerEfficient'];
  readonly płynne: MediaCapabilitiesDecodingInfo['smooth'];
  readonly czyObsługiwane: MediaCapabilitiesDecodingInfo['supported'];
}
interface We_MediaEncodingConfiguration {
  typ: MediaEncodingConfiguration['type'];
  dźwięk?: (AudioConfiguration | polskie.We_AudioConfiguration);
  wideo?: (VideoConfiguration | polskie.We_VideoConfiguration);
}
interface Wy_MediaCapabilitiesEncodingInfo {
  readonly energooszczędne: MediaCapabilitiesEncodingInfo['powerEfficient'];
  readonly płynne: MediaCapabilitiesEncodingInfo['smooth'];
  readonly czyObsługiwane: MediaCapabilitiesEncodingInfo['supported'];
}
interface We_DisplayMediaStreamOptions {
  dźwięk?: boolean | (MediaTrackConstraints | polskie.We_MediaTrackConstraints);
  wideo?: boolean | (MediaTrackConstraints | polskie.We_MediaTrackConstraints);
}
interface Wy_MediaTrackSupportedConstraints {
  readonly proporcje?: MediaTrackSupportedConstraints['aspectRatio'];
  readonly automatycznaRegulacjaWzmocnienia?: MediaTrackSupportedConstraints['autoGainControl'];
  readonly rozmycieTła?: MediaTrackSupportedConstraints['backgroundBlur'];
  readonly liczbaKanałów?: MediaTrackSupportedConstraints['channelCount'];
  readonly identyfikatorUrządzenia?: MediaTrackSupportedConstraints['deviceId'];
  readonly powierzchniaWyświetlania?: MediaTrackSupportedConstraints['displaySurface'];
  readonly usuwanieEcha?: MediaTrackSupportedConstraints['echoCancellation'];
  readonly trybSkierowaniaKamery?: MediaTrackSupportedConstraints['facingMode'];
  readonly częstotliwośćKlatek?: MediaTrackSupportedConstraints['frameRate'];
  readonly identyfikatorGrupy?: MediaTrackSupportedConstraints['groupId'];
  readonly wysokość?: MediaTrackSupportedConstraints['height'];
  readonly tłumienieSzumów?: MediaTrackSupportedConstraints['noiseSuppression'];
  readonly częstotliwośćPróbkowania?: MediaTrackSupportedConstraints['sampleRate'];
  readonly rozmiarPróbki?: MediaTrackSupportedConstraints['sampleSize'];
  readonly szerokość?: MediaTrackSupportedConstraints['width'];
}
interface We_MediaStreamConstraints {
  dźwięk?: boolean | (MediaTrackConstraints | polskie.We_MediaTrackConstraints);
  tożsamośćRozmówcy?: MediaStreamConstraints['peerIdentity'];
  preferujBieżącąKartę?: MediaStreamConstraints['preferCurrentTab'];
  wideo?: boolean | (MediaTrackConstraints | polskie.We_MediaTrackConstraints);
}
interface We_MediaKeySystemConfiguration {
  możliwościDźwięku?: (MediaKeySystemMediaCapability | polskie.We_MediaKeySystemMediaCapability)[];
  identyfikatorWyróżniający?: MediaKeySystemConfiguration['distinctiveIdentifier'];
  typyDanychInicjalizacji?: MediaKeySystemConfiguration['initDataTypes'];
  etykieta?: MediaKeySystemConfiguration['label'];
  trwałyStan?: MediaKeySystemConfiguration['persistentState'];
  typySesji?: MediaKeySystemConfiguration['sessionTypes'];
  możliwościWideo?: (MediaKeySystemMediaCapability | polskie.We_MediaKeySystemMediaCapability)[];
}
interface Wy_MediaKeySystemConfiguration {
  readonly możliwościDźwięku?: (MediaKeySystemMediaCapability & polskie.Wy_MediaKeySystemMediaCapability)[];
  readonly identyfikatorWyróżniający?: MediaKeySystemConfiguration['distinctiveIdentifier'];
  readonly typyDanychInicjalizacji?: MediaKeySystemConfiguration['initDataTypes'];
  readonly etykieta?: MediaKeySystemConfiguration['label'];
  readonly trwałyStan?: MediaKeySystemConfiguration['persistentState'];
  readonly typySesji?: MediaKeySystemConfiguration['sessionTypes'];
  readonly możliwościWideo?: (MediaKeySystemMediaCapability & polskie.Wy_MediaKeySystemMediaCapability)[];
}
interface We_MediaKeysPolicy {
  minWersjaHDCP?: MediaKeysPolicy['minHdcpVersion'];
}
interface We_MediaImage {
  rozmiary?: MediaImage['sizes'];
  źródło: MediaImage['src'];
  typ?: MediaImage['type'];
}
interface Wy_MediaImage {
  readonly rozmiary?: MediaImage['sizes'];
  readonly źródło: MediaImage['src'];
  readonly typ?: MediaImage['type'];
}
interface Wy_MediaSessionActionDetails {
  readonly akcja: MediaSessionActionDetails['action'];
  readonly szybkoPrzewiń?: MediaSessionActionDetails['fastSeek'];
  readonly przesunięciePrzewijania?: MediaSessionActionDetails['seekOffset'];
  readonly czasPrzewinięcia?: MediaSessionActionDetails['seekTime'];
}
interface We_MediaPositionState {
  czasTrwania?: MediaPositionState['duration'];
  prędkośćOdtwarzania?: MediaPositionState['playbackRate'];
  pozycja?: MediaPositionState['position'];
}
interface We_MediaTrackConstraints {
  zaawansowane?: (MediaTrackConstraintSet | polskie.We_MediaTrackConstraintSet)[];
  proporcje?: (ConstrainDouble | polskie.We_ConstrainDoubleRange);
  automatycznaRegulacjaWzmocnienia?: (ConstrainBoolean | polskie.We_ConstrainBooleanParameters);
  rozmycieTła?: (ConstrainBoolean | polskie.We_ConstrainBooleanParameters);
  liczbaKanałów?: (ConstrainULong | polskie.We_ConstrainULongRange);
  identyfikatorUrządzenia?: (ConstrainDOMString | polskie.We_ConstrainDOMStringParameters);
  powierzchniaWyświetlania?: (ConstrainDOMString | polskie.We_ConstrainDOMStringParameters);
  usuwanieEcha?: (ConstrainBoolean | polskie.We_ConstrainBooleanParameters);
  trybSkierowaniaKamery?: (ConstrainDOMString | polskie.We_ConstrainDOMStringParameters);
  częstotliwośćKlatek?: (ConstrainDouble | polskie.We_ConstrainDoubleRange);
  identyfikatorGrupy?: (ConstrainDOMString | polskie.We_ConstrainDOMStringParameters);
  wysokość?: (ConstrainULong | polskie.We_ConstrainULongRange);
  tłumienieSzumów?: (ConstrainBoolean | polskie.We_ConstrainBooleanParameters);
  częstotliwośćPróbkowania?: (ConstrainULong | polskie.We_ConstrainULongRange);
  rozmiarPróbki?: (ConstrainULong | polskie.We_ConstrainULongRange);
  szerokość?: (ConstrainULong | polskie.We_ConstrainULongRange);
}
interface Wy_MediaTrackConstraints {
  readonly zaawansowane?: (MediaTrackConstraintSet & polskie.Wy_MediaTrackConstraintSet)[];
  readonly proporcje?: ZPolami<ConstrainDouble, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly automatycznaRegulacjaWzmocnienia?: ZPolami<ConstrainBoolean, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly rozmycieTła?: ZPolami<ConstrainBoolean, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly liczbaKanałów?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly identyfikatorUrządzenia?: ZPolami<ConstrainDOMString, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly powierzchniaWyświetlania?: ZPolami<ConstrainDOMString, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly usuwanieEcha?: ZPolami<ConstrainBoolean, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly trybSkierowaniaKamery?: ZPolami<ConstrainDOMString, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly częstotliwośćKlatek?: ZPolami<ConstrainDouble, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly identyfikatorGrupy?: ZPolami<ConstrainDOMString, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly wysokość?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly tłumienieSzumów?: ZPolami<ConstrainBoolean, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly częstotliwośćPróbkowania?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly rozmiarPróbki?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly szerokość?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
}
interface Wy_MediaTrackSettings {
  readonly proporcje?: MediaTrackSettings['aspectRatio'];
  readonly automatycznaRegulacjaWzmocnienia?: MediaTrackSettings['autoGainControl'];
  readonly rozmycieTła?: MediaTrackSettings['backgroundBlur'];
  readonly liczbaKanałów?: MediaTrackSettings['channelCount'];
  readonly identyfikatorUrządzenia?: MediaTrackSettings['deviceId'];
  readonly powierzchniaWyświetlania?: MediaTrackSettings['displaySurface'];
  readonly usuwanieEcha?: MediaTrackSettings['echoCancellation'];
  readonly trybSkierowaniaKamery?: MediaTrackSettings['facingMode'];
  readonly częstotliwośćKlatek?: MediaTrackSettings['frameRate'];
  readonly identyfikatorGrupy?: MediaTrackSettings['groupId'];
  readonly wysokość?: MediaTrackSettings['height'];
  readonly tłumienieSzumów?: MediaTrackSettings['noiseSuppression'];
  readonly częstotliwośćPróbkowania?: MediaTrackSettings['sampleRate'];
  readonly rozmiarPróbki?: MediaTrackSettings['sampleSize'];
  readonly latarka?: MediaTrackSettings['torch'];
  readonly trybBalansuBieli?: MediaTrackSettings['whiteBalanceMode'];
  readonly szerokość?: MediaTrackSettings['width'];
  readonly powiększenie?: MediaTrackSettings['zoom'];
}
interface We_StructuredSerializeOptions {
  przenoszone?: StructuredSerializeOptions['transfer'];
}
interface We_MutationObserverInit {
  filtrAtrybutów?: MutationObserverInit['attributeFilter'];
  poprzedniaWartośćAtrybutu?: MutationObserverInit['attributeOldValue'];
  atrybuty?: MutationObserverInit['attributes'];
  daneZnakowe?: MutationObserverInit['characterData'];
  poprzednieDaneZnakowe?: MutationObserverInit['characterDataOldValue'];
  listaDzieci?: MutationObserverInit['childList'];
  poddrzewo?: MutationObserverInit['subtree'];
}
interface Wy_NavigationPreloadState {
  readonly włączony?: NavigationPreloadState['enabled'];
  readonly wartośćNagłówka?: NavigationPreloadState['headerValue'];
}
interface We_ShareData {
  pliki?: ShareData['files'];
  tekst?: ShareData['text'];
  tytuł?: ShareData['title'];
  adres?: ShareData['url'];
}
interface We_MIDIOptions {
  programowe?: MIDIOptions['software'];
  sysex?: MIDIOptions['sysex'];
}
interface We_GetRootNodeOptions {
  przekraczaGraniceCienia?: GetRootNodeOptions['composed'];
}
interface We_ImageEncodeOptions {
  jakość?: ImageEncodeOptions['quality'];
  typ?: ImageEncodeOptions['type'];
}
interface We_PaymentDetailsUpdate {
  błąd?: PaymentDetailsUpdate['error'];
  błędyMetodyPłatności?: PaymentDetailsUpdate['paymentMethodErrors'];
  błędyAdresuDostawy?: (AddressErrors | polskie.We_AddressErrors);
  łącznie?: (PaymentItem | polskie.We_PaymentItem);
  pozycjeWyświetlane?: (PaymentItem | polskie.We_PaymentItem)[];
  modyfikatory?: (PaymentDetailsModifier | polskie.We_PaymentDetailsModifier)[];
  opcjeDostawy?: (PaymentShippingOption | polskie.We_PaymentShippingOption)[];
}
interface We_PaymentValidationErrors {
  błąd?: PaymentValidationErrors['error'];
  płatnik?: (PayerErrors | polskie.We_PayerErrors);
  adresDostawy?: (AddressErrors | polskie.We_AddressErrors);
}
interface We_PerformanceMarkOptions {
  szczegół?: PerformanceMarkOptions['detail'];
  czasPoczątkowy?: PerformanceMarkOptions['startTime'];
}
interface We_PerformanceMeasureOptions {
  szczegół?: PerformanceMeasureOptions['detail'];
  czasTrwania?: PerformanceMeasureOptions['duration'];
  koniec?: PerformanceMeasureOptions['end'];
  początek?: PerformanceMeasureOptions['start'];
}
interface We_PerformanceObserverInit {
  zbuforowane?: PerformanceObserverInit['buffered'];
  typyWpisów?: PerformanceObserverInit['entryTypes'];
  typ?: PerformanceObserverInit['type'];
}
interface We_PermissionDescriptor {
  nazwa: PermissionDescriptor['name'];
}
interface Wy_AuthenticationExtensionsClientOutputs {
  readonly identyfikatorAplikacji?: AuthenticationExtensionsClientOutputs['appid'];
  readonly właściwościPoświadczenia?: AuthenticationExtensionsClientOutputs['credProps'];
  readonly utwórzSekretHMAC?: AuthenticationExtensionsClientOutputs['hmacCreateSecret'];
  readonly dużyBlob?: (AuthenticationExtensionsLargeBlobOutputs & polskie.Wy_AuthenticationExtensionsLargeBlobOutputs);
}
interface We_PushSubscriptionOptionsInit {
  kluczSerweraAplikacji?: PushSubscriptionOptionsInit['applicationServerKey'];
  tylkoWidoczneDlaUżytkownika?: PushSubscriptionOptionsInit['userVisibleOnly'];
}
interface Wy_RTCDtlsFingerprint {
  readonly algorytm?: RTCDtlsFingerprint['algorithm'];
  readonly wartość?: RTCDtlsFingerprint['value'];
}
interface Wy_RTCEncodedAudioFrameMetadata {
  readonly numerSekwencyjny?: RTCEncodedAudioFrameMetadata['sequenceNumber'];
  readonly źródłaSkładowe?: RTCEncodedAudioFrameMetadata['contributingSources'];
  readonly typMIME?: RTCEncodedAudioFrameMetadata['mimeType'];
  readonly typŁadunku?: RTCEncodedAudioFrameMetadata['payloadType'];
  readonly znacznikCzasuRTP?: RTCEncodedAudioFrameMetadata['rtpTimestamp'];
  readonly źródłoSynchronizacji?: RTCEncodedAudioFrameMetadata['synchronizationSource'];
}
interface Wy_RTCEncodedVideoFrameMetadata {
  readonly zależności?: RTCEncodedVideoFrameMetadata['dependencies'];
  readonly identyfikatorKlatki?: RTCEncodedVideoFrameMetadata['frameId'];
  readonly wysokość?: RTCEncodedVideoFrameMetadata['height'];
  readonly indeksPrzestrzenny?: RTCEncodedVideoFrameMetadata['spatialIndex'];
  readonly indeksCzasowy?: RTCEncodedVideoFrameMetadata['temporalIndex'];
  readonly sygnaturaCzasowa?: RTCEncodedVideoFrameMetadata['timestamp'];
  readonly szerokość?: RTCEncodedVideoFrameMetadata['width'];
  readonly źródłaSkładowe?: RTCEncodedVideoFrameMetadata['contributingSources'];
  readonly typMIME?: RTCEncodedVideoFrameMetadata['mimeType'];
  readonly typŁadunku?: RTCEncodedVideoFrameMetadata['payloadType'];
  readonly znacznikCzasuRTP?: RTCEncodedVideoFrameMetadata['rtpTimestamp'];
  readonly źródłoSynchronizacji?: RTCEncodedVideoFrameMetadata['synchronizationSource'];
}
interface We_RTCIceCandidateInit {
  kandydat?: RTCIceCandidateInit['candidate'];
  indeksLiniiMediówSDP?: RTCIceCandidateInit['sdpMLineIndex'];
  identyfikatorMediówSDP?: RTCIceCandidateInit['sdpMid'];
  fragmentNazwyUżytkownika?: RTCIceCandidateInit['usernameFragment'];
}
interface Wy_RTCIceCandidateInit {
  readonly kandydat?: RTCIceCandidateInit['candidate'];
  readonly indeksLiniiMediówSDP?: RTCIceCandidateInit['sdpMLineIndex'];
  readonly identyfikatorMediówSDP?: RTCIceCandidateInit['sdpMid'];
  readonly fragmentNazwyUżytkownika?: RTCIceCandidateInit['usernameFragment'];
}
interface Wy_RTCIceCandidatePair {
  readonly lokalny: RTCIceCandidatePair['local'];
  readonly zdalny: RTCIceCandidatePair['remote'];
}
interface We_RTCRtpTransceiverInit {
  kierunek?: RTCRtpTransceiverInit['direction'];
  kodowaniaWysyłki?: (RTCRtpEncodingParameters | polskie.We_RTCRtpEncodingParameters)[];
  strumienie?: RTCRtpTransceiverInit['streams'];
}
interface We_RTCAnswerOptions {
  
}
interface We_RTCSessionDescriptionInit {
  sdp?: RTCSessionDescriptionInit['sdp'];
  typ: RTCSessionDescriptionInit['type'];
}
interface Wy_RTCSessionDescriptionInit {
  readonly typ: RTCSessionDescriptionInit['type'];
}
interface We_RTCDataChannelInit {
  id?: RTCDataChannelInit['id'];
  maksCzasŻyciaPakietu?: RTCDataChannelInit['maxPacketLifeTime'];
  maksLiczbaRetransmisji?: RTCDataChannelInit['maxRetransmits'];
  wynegocjowany?: RTCDataChannelInit['negotiated'];
  uporządkowany?: RTCDataChannelInit['ordered'];
  protokół?: RTCDataChannelInit['protocol'];
}
interface We_RTCOfferOptions {
  restartIce?: RTCOfferOptions['iceRestart'];
  proponujOdbiórDźwięku?: RTCOfferOptions['offerToReceiveAudio'];
  proponujOdbiórObrazu?: RTCOfferOptions['offerToReceiveVideo'];
}
interface We_RTCConfiguration {
  politykaŁączeniaStrumieni?: RTCConfiguration['bundlePolicy'];
  certyfikaty?: RTCConfiguration['certificates'];
  rozmiarPuliKandydatówICE?: RTCConfiguration['iceCandidatePoolSize'];
  serweryICE?: (RTCIceServer | polskie.We_RTCIceServer)[];
  politykaTransportuICE?: RTCConfiguration['iceTransportPolicy'];
  politykaMultipleksowaniaRTCP?: RTCConfiguration['rtcpMuxPolicy'];
}
interface Wy_RTCConfiguration {
  readonly politykaŁączeniaStrumieni?: RTCConfiguration['bundlePolicy'];
  readonly certyfikaty?: RTCConfiguration['certificates'];
  readonly rozmiarPuliKandydatówICE?: RTCConfiguration['iceCandidatePoolSize'];
  readonly serweryICE?: (RTCIceServer & polskie.Wy_RTCIceServer)[];
  readonly politykaTransportuICE?: RTCConfiguration['iceTransportPolicy'];
  readonly politykaMultipleksowaniaRTCP?: RTCConfiguration['rtcpMuxPolicy'];
}
interface We_RTCLocalSessionDescriptionInit {
  sdp?: RTCLocalSessionDescriptionInit['sdp'];
  typ?: RTCLocalSessionDescriptionInit['type'];
}
interface Wy_RTCRtpContributingSource {
  readonly poziomDźwięku?: RTCRtpContributingSource['audioLevel'];
  readonly znacznikCzasuRTP: RTCRtpContributingSource['rtpTimestamp'];
  readonly źródło: RTCRtpContributingSource['source'];
  readonly sygnaturaCzasowa: RTCRtpContributingSource['timestamp'];
}
interface Wy_RTCRtpReceiveParameters {
  readonly kodeki: (RTCRtpCodecParameters & polskie.Wy_RTCRtpCodecParameters)[];
  readonly rozszerzeniaNagłówków: (RTCRtpHeaderExtensionParameters & polskie.Wy_RTCRtpHeaderExtensionParameters)[];
}
interface Wy_RTCRtpSynchronizationSource {
  readonly poziomDźwięku?: RTCRtpSynchronizationSource['audioLevel'];
  readonly znacznikCzasuRTP: RTCRtpSynchronizationSource['rtpTimestamp'];
  readonly źródło: RTCRtpSynchronizationSource['source'];
  readonly sygnaturaCzasowa: RTCRtpSynchronizationSource['timestamp'];
}
interface We_RTCRtpSendParameters {
  preferencjaDegradacji?: RTCRtpSendParameters['degradationPreference'];
  kodowania: (RTCRtpEncodingParameters | polskie.We_RTCRtpEncodingParameters)[];
  identyfikatorTransakcji: RTCRtpSendParameters['transactionId'];
  kodeki: (RTCRtpCodecParameters | polskie.We_RTCRtpCodecParameters)[];
  rozszerzeniaNagłówków: (RTCRtpHeaderExtensionParameters | polskie.We_RTCRtpHeaderExtensionParameters)[];
  rtcp: (RTCRtcpParameters | polskie.We_RTCRtcpParameters);
}
interface Wy_RTCRtpSendParameters {
  readonly preferencjaDegradacji?: RTCRtpSendParameters['degradationPreference'];
  readonly kodowania: (RTCRtpEncodingParameters & polskie.Wy_RTCRtpEncodingParameters)[];
  readonly identyfikatorTransakcji: RTCRtpSendParameters['transactionId'];
  readonly kodeki: (RTCRtpCodecParameters & polskie.Wy_RTCRtpCodecParameters)[];
  readonly rozszerzeniaNagłówków: (RTCRtpHeaderExtensionParameters & polskie.Wy_RTCRtpHeaderExtensionParameters)[];
}
interface We_RTCRtpCodec {
  kanały?: RTCRtpCodec['channels'];
  częstotliwośćZegara: RTCRtpCodec['clockRate'];
  typMIME: RTCRtpCodec['mimeType'];
  liniaFmtpSDP?: RTCRtpCodec['sdpFmtpLine'];
}
interface Wy_RTCRtpCodec {
  readonly kanały?: RTCRtpCodec['channels'];
  readonly częstotliwośćZegara: RTCRtpCodec['clockRate'];
  readonly typMIME: RTCRtpCodec['mimeType'];
  readonly liniaFmtpSDP?: RTCRtpCodec['sdpFmtpLine'];
}
interface We_ReadableStreamGetReaderOptions {
  tryb?: ReadableStreamGetReaderOptions['mode'];
}
interface We_ReadableWritablePair<R = any, W = any> {
  czytelny: ReadableWritablePair<R, W>['readable'];
  zapisywalne: ReadableWritablePair<R, W>['writable'];
}
interface We_StreamPipeOptions {
  niePrzerywaj?: StreamPipeOptions['preventAbort'];
  nieAnuluj?: StreamPipeOptions['preventCancel'];
  nieZamykaj?: StreamPipeOptions['preventClose'];
  sygnał?: StreamPipeOptions['signal'];
}
interface We_ReadableStreamIteratorOptions {
  nieAnuluj?: ReadableStreamIteratorOptions['preventCancel'];
}
interface Wy_ReadableStreamReadValueResult<T> {
  readonly gotowe: ReadableStreamReadValueResult<T>['done'];
  readonly wartość: ReadableStreamReadValueResult<T>['value'];
}
interface Wy_ReadableStreamReadDoneResult<T> {
  readonly gotowe: ReadableStreamReadDoneResult<T>['done'];
  readonly wartość: ReadableStreamReadDoneResult<T>['value'];
}
interface We_ResizeObserverOptions {
  pudełko?: ResizeObserverOptions['box'];
}
interface We_SVGBoundingBoxOptions {
  przycięte?: SVGBoundingBoxOptions['clipped'];
  wypełnij?: SVGBoundingBoxOptions['fill'];
  znaczniki?: SVGBoundingBoxOptions['markers'];
  obrys?: SVGBoundingBoxOptions['stroke'];
}
interface We_GetComposedRangesOptions {
  korzenieCienia?: GetComposedRangesOptions['shadowRoots'];
}
interface We_RegistrationOptions {
  zakresDziałania?: RegistrationOptions['scope'];
  typ?: RegistrationOptions['type'];
  aktualizacjaPrzezPamięćPodręczną?: RegistrationOptions['updateViaCache'];
}
interface We_GetNotificationOptions {
  etykietaGrupująca?: GetNotificationOptions['tag'];
}
interface We_NotificationOptions {
  odznaka?: NotificationOptions['badge'];
  treść?: NotificationOptions['body'];
  dane?: NotificationOptions['data'];
  obejrzyj?: NotificationOptions['dir'];
  ikona?: NotificationOptions['icon'];
  kodJęzyka?: NotificationOptions['lang'];
  wymagaInterakcji?: NotificationOptions['requireInteraction'];
  cichy?: NotificationOptions['silent'];
  etykietaGrupująca?: NotificationOptions['tag'];
}
interface Wy_StorageEstimate {
  readonly limitMiejsca?: StorageEstimate['quota'];
  readonly zajęteMiejsce?: StorageEstimate['usage'];
}
interface We_RTCCertificateExpiration {
  wygasa?: RTCCertificateExpiration['expires'];
}
interface We_Algorithm {
  nazwa: Algorithm['name'];
}
interface We_RsaOaepParams {
  etykieta?: RsaOaepParams['label'];
  nazwa: RsaOaepParams['name'];
}
interface We_AesCtrParams {
  licznik: AesCtrParams['counter'];
  długość: AesCtrParams['length'];
  nazwa: AesCtrParams['name'];
}
interface We_AesCbcParams {
  wektorPoczątkowy: AesCbcParams['iv'];
  nazwa: AesCbcParams['name'];
}
interface We_AesGcmParams {
  daneDodatkowe?: AesGcmParams['additionalData'];
  wektorPoczątkowy: AesGcmParams['iv'];
  długośćZnacznika?: AesGcmParams['tagLength'];
  nazwa: AesGcmParams['name'];
}
interface We_EcdhKeyDeriveParams {
  publiczny: EcdhKeyDeriveParams['public'];
  nazwa: EcdhKeyDeriveParams['name'];
}
interface We_HkdfParams {
  skrót: (HashAlgorithmIdentifier | polskie.We_Algorithm);
  informuj: HkdfParams['info'];
  sól: HkdfParams['salt'];
  nazwa: HkdfParams['name'];
}
interface We_Pbkdf2Params {
  skrót: (HashAlgorithmIdentifier | polskie.We_Algorithm);
  liczbaPowtórzeń: Pbkdf2Params['iterations'];
  sól: Pbkdf2Params['salt'];
  nazwa: Pbkdf2Params['name'];
}
interface We_AesDerivedKeyParams {
  długość: AesDerivedKeyParams['length'];
  nazwa: AesDerivedKeyParams['name'];
}
interface We_HmacImportParams {
  skrót: (HashAlgorithmIdentifier | polskie.We_Algorithm);
  długość?: HmacImportParams['length'];
  nazwa: HmacImportParams['name'];
}
interface We_RsaHashedKeyGenParams {
  skrót: (HashAlgorithmIdentifier | polskie.We_Algorithm);
  długośćModułu: RsaHashedKeyGenParams['modulusLength'];
  wykładnikPubliczny: RsaHashedKeyGenParams['publicExponent'];
  nazwa: RsaHashedKeyGenParams['name'];
}
interface We_EcKeyGenParams {
  nazwanaKrzywa: EcKeyGenParams['namedCurve'];
  nazwa: EcKeyGenParams['name'];
}
interface We_AesKeyGenParams {
  długość: AesKeyGenParams['length'];
  nazwa: AesKeyGenParams['name'];
}
interface We_HmacKeyGenParams {
  skrót: (HashAlgorithmIdentifier | polskie.We_Algorithm);
  długość?: HmacKeyGenParams['length'];
  nazwa: HmacKeyGenParams['name'];
}
interface Wy_CryptoKeyPair {
  readonly kluczPrywatny: CryptoKeyPair['privateKey'];
  readonly kluczPubliczny: CryptoKeyPair['publicKey'];
}
interface We_RsaHashedImportParams {
  skrót: (HashAlgorithmIdentifier | polskie.We_Algorithm);
  nazwa: RsaHashedImportParams['name'];
}
interface We_EcKeyImportParams {
  nazwanaKrzywa: EcKeyImportParams['namedCurve'];
  nazwa: EcKeyImportParams['name'];
}
interface We_RsaPssParams {
  długośćSoli: RsaPssParams['saltLength'];
  nazwa: RsaPssParams['name'];
}
interface We_EcdsaParams {
  skrót: (HashAlgorithmIdentifier | polskie.We_Algorithm);
  nazwa: EcdsaParams['name'];
}
interface We_TextDecodeOptions {
  strumień?: TextDecodeOptions['stream'];
}
interface Wy_TextEncoderEncodeIntoResult {
  readonly liczbaOdczytanychZnaków: TextEncoderEncodeIntoResult['read'];
  readonly liczbaZapisanychBajtów: TextEncoderEncodeIntoResult['written'];
}
interface We_VideoColorSpaceInit {
  pełnyZakres?: VideoColorSpaceInit['fullRange'];
  macierz?: VideoColorSpaceInit['matrix'];
  barwyPodstawowe?: VideoColorSpaceInit['primaries'];
  przenoszone?: VideoColorSpaceInit['transfer'];
}
interface Wy_VideoColorSpaceInit {
  readonly pełnyZakres?: VideoColorSpaceInit['fullRange'];
  readonly macierz?: VideoColorSpaceInit['matrix'];
  readonly barwyPodstawowe?: VideoColorSpaceInit['primaries'];
  readonly przenoszone?: VideoColorSpaceInit['transfer'];
}
interface We_VideoDecoderConfig {
  kodek: VideoDecoderConfig['codec'];
  zakodowanaWysokość?: VideoDecoderConfig['codedHeight'];
  zakodowanaSzerokość?: VideoDecoderConfig['codedWidth'];
  przestrzeńKolorów?: (VideoColorSpaceInit | polskie.We_VideoColorSpaceInit);
  opis?: VideoDecoderConfig['description'];
  wysokośćProporcjiWyświetlania?: VideoDecoderConfig['displayAspectHeight'];
  szerokośćProporcjiWyświetlania?: VideoDecoderConfig['displayAspectWidth'];
  akceleracjaSprzętowa?: VideoDecoderConfig['hardwareAcceleration'];
  optymalizujPodOpóźnienie?: VideoDecoderConfig['optimizeForLatency'];
}
interface Wy_VideoDecoderConfig {
  readonly kodek: VideoDecoderConfig['codec'];
  readonly zakodowanaWysokość?: VideoDecoderConfig['codedHeight'];
  readonly zakodowanaSzerokość?: VideoDecoderConfig['codedWidth'];
  readonly przestrzeńKolorów?: (VideoColorSpaceInit & polskie.Wy_VideoColorSpaceInit);
  readonly opis?: VideoDecoderConfig['description'];
  readonly wysokośćProporcjiWyświetlania?: VideoDecoderConfig['displayAspectHeight'];
  readonly szerokośćProporcjiWyświetlania?: VideoDecoderConfig['displayAspectWidth'];
  readonly akceleracjaSprzętowa?: VideoDecoderConfig['hardwareAcceleration'];
  readonly optymalizujPodOpóźnienie?: VideoDecoderConfig['optimizeForLatency'];
}
interface We_VideoEncoderConfig {
  alfa?: VideoEncoderConfig['alpha'];
  avc?: (AvcEncoderConfig | polskie.We_AvcEncoderConfig);
  przepływność?: VideoEncoderConfig['bitrate'];
  trybPrzepływności?: VideoEncoderConfig['bitrateMode'];
  kodek: VideoEncoderConfig['codec'];
  wskazówkaOZawartości?: VideoEncoderConfig['contentHint'];
  wysokośćWyświetlania?: VideoEncoderConfig['displayHeight'];
  szerokośćWyświetlania?: VideoEncoderConfig['displayWidth'];
  liczbaKlatekNaSekundę?: VideoEncoderConfig['framerate'];
  akceleracjaSprzętowa?: VideoEncoderConfig['hardwareAcceleration'];
  wysokość: VideoEncoderConfig['height'];
  trybOpóźnienia?: VideoEncoderConfig['latencyMode'];
  trybSkalowalności?: VideoEncoderConfig['scalabilityMode'];
  szerokość: VideoEncoderConfig['width'];
}
interface Wy_VideoEncoderConfig {
  readonly alfa?: VideoEncoderConfig['alpha'];
  readonly przepływność?: VideoEncoderConfig['bitrate'];
  readonly trybPrzepływności?: VideoEncoderConfig['bitrateMode'];
  readonly kodek: VideoEncoderConfig['codec'];
  readonly wskazówkaOZawartości?: VideoEncoderConfig['contentHint'];
  readonly wysokośćWyświetlania?: VideoEncoderConfig['displayHeight'];
  readonly szerokośćWyświetlania?: VideoEncoderConfig['displayWidth'];
  readonly liczbaKlatekNaSekundę?: VideoEncoderConfig['framerate'];
  readonly akceleracjaSprzętowa?: VideoEncoderConfig['hardwareAcceleration'];
  readonly wysokość: VideoEncoderConfig['height'];
  readonly trybOpóźnienia?: VideoEncoderConfig['latencyMode'];
  readonly trybSkalowalności?: VideoEncoderConfig['scalabilityMode'];
  readonly szerokość: VideoEncoderConfig['width'];
}
interface We_VideoEncoderEncodeOptions {
  avc?: (VideoEncoderEncodeOptionsForAvc | polskie.We_VideoEncoderEncodeOptionsForAvc);
  klatkaKluczowa?: VideoEncoderEncodeOptions['keyFrame'];
}
interface We_VideoFrameCopyToOptions {
  przestrzeńKolorów?: VideoFrameCopyToOptions['colorSpace'];
  format?: VideoFrameCopyToOptions['format'];
  układ?: (PlaneLayout | polskie.We_PlaneLayout)[];
  kształtProstokąta?: (DOMRectInit | polskie.We_DOMRectInit);
}
interface We_PlaneLayout {
  przesunięcie: PlaneLayout['offset'];
  skokWiersza: PlaneLayout['stride'];
}
interface Wy_PlaneLayout {
  readonly przesunięcie: PlaneLayout['offset'];
  readonly skokWiersza: PlaneLayout['stride'];
}
interface Wy_ANGLE_instanced_arrays {
  rysujTabliceInstancjamiANGLE(mode: GLenum, first: GLint, count: GLsizei, primcount: GLsizei): void;
  rysujElementyInstancjamiANGLE(mode: GLenum, count: GLsizei, type: GLenum, offset: GLintptr, primcount: GLsizei): void;
  ustawDzielnikAtrybutuWierzchołkaANGLE(index: GLuint, divisor: GLuint): void;
  readonly DZIELNIK_TABLICY_ATRYBUTU_WIERZCHOŁKA_ANGLE: ANGLE_instanced_arrays['VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE'];
}
interface Wy_EXT_blend_minmax {
  readonly MINIMUM_EXT: EXT_blend_minmax['MIN_EXT'];
  readonly MAKSIMUM_EXT: EXT_blend_minmax['MAX_EXT'];
}
interface Wy_EXT_color_buffer_half_float {
  readonly TYP_SKŁADOWYCH_ZAŁĄCZNIKA_BUFORA_RAMKI_EXT: EXT_color_buffer_half_float['FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE_EXT'];
  readonly ZNORMALIZOWANE_BEZ_ZNAKU_EXT: EXT_color_buffer_half_float['UNSIGNED_NORMALIZED_EXT'];
}
interface Wy_EXT_sRGB {
  readonly SRGB_ALFA_EXT: EXT_sRGB['SRGB_ALPHA_EXT'];
  readonly SRGB8_ALFA8_EXT: EXT_sRGB['SRGB8_ALPHA8_EXT'];
  readonly KODOWANIE_KOLORU_ZAŁĄCZNIKA_BUFORA_RAMKI_EXT: EXT_sRGB['FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING_EXT'];
}
interface Wy_EXT_texture_compression_bptc {
  readonly SKOMPRESOWANY_RGBA_BPTC_UNORM_EXT: EXT_texture_compression_bptc['COMPRESSED_RGBA_BPTC_UNORM_EXT'];
  readonly SKOMPRESOWANY_SRGB_ALFA_BPTC_UNORM_EXT: EXT_texture_compression_bptc['COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT'];
  readonly SKOMPRESOWANY_RGB_BPTC_ZMIENNY_ZE_ZNAKIEM_EXT: EXT_texture_compression_bptc['COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT'];
  readonly SKOMPRESOWANY_RGB_BPTC_ZMIENNY_BEZ_ZNAKU_EXT: EXT_texture_compression_bptc['COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT'];
}
interface Wy_EXT_texture_compression_rgtc {
  readonly SKOMPRESOWANY_CZERWONY_RGTC1_EXT: EXT_texture_compression_rgtc['COMPRESSED_RED_RGTC1_EXT'];
  readonly SKOMPRESOWANY_ZE_ZNAKIEM_CZERWONY_RGTC1_EXT: EXT_texture_compression_rgtc['COMPRESSED_SIGNED_RED_RGTC1_EXT'];
  readonly SKOMPRESOWANY_CZERWONY_ZIELONY_RGTC2_EXT: EXT_texture_compression_rgtc['COMPRESSED_RED_GREEN_RGTC2_EXT'];
  readonly SKOMPRESOWANY_ZE_ZNAKIEM_CZERWONY_ZIELONY_RGTC2_EXT: EXT_texture_compression_rgtc['COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT'];
}
interface Wy_EXT_texture_filter_anisotropic {
  readonly MAKS_ANIZOTROPIA_TEKSTURY_EXT: EXT_texture_filter_anisotropic['TEXTURE_MAX_ANISOTROPY_EXT'];
  readonly MAKS_MAKSYMALNA_ANIZOTROPIA_TEKSTURY_EXT: EXT_texture_filter_anisotropic['MAX_TEXTURE_MAX_ANISOTROPY_EXT'];
}
interface Wy_KHR_parallel_shader_compile {
  readonly STAN_UKOŃCZENIA_KHR: KHR_parallel_shader_compile['COMPLETION_STATUS_KHR'];
}
interface Wy_OES_standard_derivatives {
  readonly WSKAZÓWKA_POCHODNYCH_SHADERA_FRAGMENTÓW_OES: OES_standard_derivatives['FRAGMENT_SHADER_DERIVATIVE_HINT_OES'];
}
interface Wy_OES_texture_half_float {
  readonly ZMIENNOPRZECINKOWY_POŁÓWKOWY_OES: OES_texture_half_float['HALF_FLOAT_OES'];
}
interface Wy_OES_draw_buffers_indexed {
  ustawOsobneRównaniaMieszaniaiOES(buf: GLuint, modeRGB: GLenum, modeAlpha: GLenum): void;
  ustawRównanieMieszaniaiOES(buf: GLuint, mode: GLenum): void;
  ustawOsobneFunkcjeMieszaniaiOES(buf: GLuint, srcRGB: GLenum, dstRGB: GLenum, srcAlpha: GLenum, dstAlpha: GLenum): void;
  ustawFunkcjęMieszaniaiOES(buf: GLuint, src: GLenum, dst: GLenum): void;
  ustawMaskęKolorówiOES(buf: GLuint, r: GLboolean, g: GLboolean, b: GLboolean, a: GLboolean): void;
  dezaktywujiOES(target: GLenum, index: GLuint): void;
  aktywujiOES(target: GLenum, index: GLuint): void;
}
interface Wy_OES_vertex_array_object {
  dowiążTablicęWierzchołkówOES(arrayObject: WebGLVertexArrayObjectOES | null): void;
  utwórzTablicęWierzchołkówOES(): WebGLVertexArrayObjectOES;
  skasujTablicęWierzchołkówOES(arrayObject: WebGLVertexArrayObjectOES | null): void;
  czyTablicaWierzchołkówOES(arrayObject: WebGLVertexArrayObjectOES | null): GLboolean;
  readonly DOWIĄZANIE_TABLICY_WIERZCHOŁKÓW_OES: OES_vertex_array_object['VERTEX_ARRAY_BINDING_OES'];
}
interface Wy_OVR_multiview2 {
  podłączTeksturęWielowidokowąOVR(target: GLenum, attachment: GLenum, texture: WebGLTexture | null, level: GLint, baseViewIndex: GLint, numViews: GLsizei): void;
  readonly LICZBA_WIDOKÓW_TEKSTURY_ZAŁĄCZNIKA_BUFORA_RAMKI_OVR: OVR_multiview2['FRAMEBUFFER_ATTACHMENT_TEXTURE_NUM_VIEWS_OVR'];
  readonly INDEKS_WIDOKU_BAZOWEGO_TEKSTURY_ZAŁĄCZNIKA_BUFORA_RAMKI_OVR: OVR_multiview2['FRAMEBUFFER_ATTACHMENT_TEXTURE_BASE_VIEW_INDEX_OVR'];
  readonly MAKS_WIDOKI_OVR: OVR_multiview2['MAX_VIEWS_OVR'];
  readonly NIEKOMPLETNE_CELE_WIDOKÓW_BUFORA_RAMKI_OVR: OVR_multiview2['FRAMEBUFFER_INCOMPLETE_VIEW_TARGETS_OVR'];
}
interface Wy_WEBGL_color_buffer_float {
  readonly TYP_SKŁADOWYCH_ZAŁĄCZNIKA_BUFORA_RAMKI_EXT: WEBGL_color_buffer_float['FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE_EXT'];
  readonly ZNORMALIZOWANE_BEZ_ZNAKU_EXT: WEBGL_color_buffer_float['UNSIGNED_NORMALIZED_EXT'];
}
interface Wy_WEBGL_compressed_texture_astc {
  pobierzObsługiwaneProfile(): string[];
  readonly SKOMPRESOWANY_RGBA_ASTC_4x4_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_4x4_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_5x4_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_5x4_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_5x5_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_5x5_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_6x5_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_6x5_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_6x6_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_6x6_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_8x5_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_8x5_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_8x6_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_8x6_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_8x8_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_8x8_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_10x5_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_10x5_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_10x6_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_10x6_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_10x8_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_10x8_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_10x10_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_10x10_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_12x10_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_12x10_KHR'];
  readonly SKOMPRESOWANY_RGBA_ASTC_12x12_KHR: WEBGL_compressed_texture_astc['COMPRESSED_RGBA_ASTC_12x12_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_4x4_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_5x4_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_5x5_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_6x5_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_6x6_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_8x5_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_8x6_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_8x8_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_10x5_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_10x6_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_10x8_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_10x10_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_12x10_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ASTC_12x12_KHR: WEBGL_compressed_texture_astc['COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR'];
}
interface Wy_WEBGL_compressed_texture_etc {
  readonly SKOMPRESOWANY_R11_EAC: WEBGL_compressed_texture_etc['COMPRESSED_R11_EAC'];
  readonly SKOMPRESOWANY_ZE_ZNAKIEM_R11_EAC: WEBGL_compressed_texture_etc['COMPRESSED_SIGNED_R11_EAC'];
  readonly SKOMPRESOWANY_RG11_EAC: WEBGL_compressed_texture_etc['COMPRESSED_RG11_EAC'];
  readonly SKOMPRESOWANY_ZE_ZNAKIEM_RG11_EAC: WEBGL_compressed_texture_etc['COMPRESSED_SIGNED_RG11_EAC'];
  readonly SKOMPRESOWANY_RGB8_ETC2: WEBGL_compressed_texture_etc['COMPRESSED_RGB8_ETC2'];
  readonly SKOMPRESOWANY_SRGB8_ETC2: WEBGL_compressed_texture_etc['COMPRESSED_SRGB8_ETC2'];
  readonly SKOMPRESOWANY_RGB8_PRZEBIJAJĄCA_ALFA1_ETC2: WEBGL_compressed_texture_etc['COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2'];
  readonly SKOMPRESOWANY_SRGB8_PRZEBIJAJĄCA_ALFA1_ETC2: WEBGL_compressed_texture_etc['COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2'];
  readonly SKOMPRESOWANY_RGBA8_ETC2_EAC: WEBGL_compressed_texture_etc['COMPRESSED_RGBA8_ETC2_EAC'];
  readonly SKOMPRESOWANY_SRGB8_ALFA8_ETC2_EAC: WEBGL_compressed_texture_etc['COMPRESSED_SRGB8_ALPHA8_ETC2_EAC'];
}
interface Wy_WEBGL_compressed_texture_etc1 {
  readonly SKOMPRESOWANY_RGB_ETC1_WEBGL: WEBGL_compressed_texture_etc1['COMPRESSED_RGB_ETC1_WEBGL'];
}
interface Wy_WEBGL_compressed_texture_pvrtc {
  readonly SKOMPRESOWANY_RGB_PVRTC_4BPPV1_IMG: WEBGL_compressed_texture_pvrtc['COMPRESSED_RGB_PVRTC_4BPPV1_IMG'];
  readonly SKOMPRESOWANY_RGB_PVRTC_2BPPV1_IMG: WEBGL_compressed_texture_pvrtc['COMPRESSED_RGB_PVRTC_2BPPV1_IMG'];
  readonly SKOMPRESOWANY_RGBA_PVRTC_4BPPV1_IMG: WEBGL_compressed_texture_pvrtc['COMPRESSED_RGBA_PVRTC_4BPPV1_IMG'];
  readonly SKOMPRESOWANY_RGBA_PVRTC_2BPPV1_IMG: WEBGL_compressed_texture_pvrtc['COMPRESSED_RGBA_PVRTC_2BPPV1_IMG'];
}
interface Wy_WEBGL_compressed_texture_s3tc {
  readonly SKOMPRESOWANY_RGB_S3TC_DXT1_EXT: WEBGL_compressed_texture_s3tc['COMPRESSED_RGB_S3TC_DXT1_EXT'];
  readonly SKOMPRESOWANY_RGBA_S3TC_DXT1_EXT: WEBGL_compressed_texture_s3tc['COMPRESSED_RGBA_S3TC_DXT1_EXT'];
  readonly SKOMPRESOWANY_RGBA_S3TC_DXT3_EXT: WEBGL_compressed_texture_s3tc['COMPRESSED_RGBA_S3TC_DXT3_EXT'];
  readonly SKOMPRESOWANY_RGBA_S3TC_DXT5_EXT: WEBGL_compressed_texture_s3tc['COMPRESSED_RGBA_S3TC_DXT5_EXT'];
}
interface Wy_WEBGL_compressed_texture_s3tc_srgb {
  readonly SKOMPRESOWANY_SRGB_S3TC_DXT1_EXT: WEBGL_compressed_texture_s3tc_srgb['COMPRESSED_SRGB_S3TC_DXT1_EXT'];
  readonly SKOMPRESOWANY_SRGB_ALFA_S3TC_DXT1_EXT: WEBGL_compressed_texture_s3tc_srgb['COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT'];
  readonly SKOMPRESOWANY_SRGB_ALFA_S3TC_DXT3_EXT: WEBGL_compressed_texture_s3tc_srgb['COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT'];
  readonly SKOMPRESOWANY_SRGB_ALFA_S3TC_DXT5_EXT: WEBGL_compressed_texture_s3tc_srgb['COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT'];
}
interface Wy_WEBGL_debug_renderer_info {
  readonly NIEZAMASKOWANY_DOSTAWCA_WEBGL: WEBGL_debug_renderer_info['UNMASKED_VENDOR_WEBGL'];
  readonly NIEZAMASKOWANY_MECHANIZM_RENDERUJĄCY_WEBGL: WEBGL_debug_renderer_info['UNMASKED_RENDERER_WEBGL'];
}
interface Wy_WEBGL_debug_shaders {
  pobierzPrzetłumaczonyKodShadera(shader: WebGLShader): string;
}
interface Wy_WEBGL_depth_texture {
  readonly CAŁKOWITA_BEZ_ZNAKU_24_8_WEBGL: WEBGL_depth_texture['UNSIGNED_INT_24_8_WEBGL'];
}
interface Wy_WEBGL_draw_buffers {
  rysujDoBuforówWEBGL(buffers: GLenum[]): void;
  rysujDoBuforówWEBGL(buffers: Iterable<GLenum>): void;
  readonly ZAŁĄCZNIK_KOLORU0_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT0_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU1_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT1_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU2_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT2_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU3_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT3_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU4_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT4_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU5_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT5_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU6_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT6_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU7_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT7_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU8_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT8_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU9_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT9_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU10_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT10_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU11_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT11_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU12_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT12_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU13_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT13_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU14_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT14_WEBGL'];
  readonly ZAŁĄCZNIK_KOLORU15_WEBGL: WEBGL_draw_buffers['COLOR_ATTACHMENT15_WEBGL'];
  readonly BUFOR_RYSOWANIA0_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER0_WEBGL'];
  readonly BUFOR_RYSOWANIA1_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER1_WEBGL'];
  readonly BUFOR_RYSOWANIA2_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER2_WEBGL'];
  readonly BUFOR_RYSOWANIA3_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER3_WEBGL'];
  readonly BUFOR_RYSOWANIA4_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER4_WEBGL'];
  readonly BUFOR_RYSOWANIA5_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER5_WEBGL'];
  readonly BUFOR_RYSOWANIA6_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER6_WEBGL'];
  readonly BUFOR_RYSOWANIA7_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER7_WEBGL'];
  readonly BUFOR_RYSOWANIA8_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER8_WEBGL'];
  readonly BUFOR_RYSOWANIA9_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER9_WEBGL'];
  readonly BUFOR_RYSOWANIA10_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER10_WEBGL'];
  readonly BUFOR_RYSOWANIA11_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER11_WEBGL'];
  readonly BUFOR_RYSOWANIA12_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER12_WEBGL'];
  readonly BUFOR_RYSOWANIA13_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER13_WEBGL'];
  readonly BUFOR_RYSOWANIA14_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER14_WEBGL'];
  readonly BUFOR_RYSOWANIA15_WEBGL: WEBGL_draw_buffers['DRAW_BUFFER15_WEBGL'];
  readonly MAKS_ZAŁĄCZNIKI_KOLORU_WEBGL: WEBGL_draw_buffers['MAX_COLOR_ATTACHMENTS_WEBGL'];
  readonly MAKS_BUFORY_RYSOWANIA_WEBGL: WEBGL_draw_buffers['MAX_DRAW_BUFFERS_WEBGL'];
}
interface Wy_WEBGL_lose_context {
  utraćKontekst(): void;
  przywróćKontekst(): void;
}
interface Wy_WEBGL_multi_draw {
  rysujWieleTablicInstancjamiWEBGL(mode: GLenum, firstsList: Int32Array<ArrayBufferLike> | GLint[], firstsOffset: number, countsList: Int32Array<ArrayBufferLike> | GLsizei[], countsOffset: number, instanceCountsList: Int32Array<ArrayBufferLike> | GLsizei[], instanceCountsOffset: number, drawcount: GLsizei): void;
  rysujWieleTablicInstancjamiWEBGL(mode: GLenum, firstsList: Int32Array<ArrayBufferLike> | Iterable<GLint>, firstsOffset: number, countsList: Int32Array<ArrayBufferLike> | Iterable<GLsizei>, countsOffset: number, instanceCountsList: Int32Array<ArrayBufferLike> | Iterable<GLsizei>, instanceCountsOffset: number, drawcount: GLsizei): void;
  rysujWieleTablicWEBGL(mode: GLenum, firstsList: Int32Array<ArrayBufferLike> | GLint[], firstsOffset: number, countsList: Int32Array<ArrayBufferLike> | GLsizei[], countsOffset: number, drawcount: GLsizei): void;
  rysujWieleTablicWEBGL(mode: GLenum, firstsList: Int32Array<ArrayBufferLike> | Iterable<GLint>, firstsOffset: number, countsList: Int32Array<ArrayBufferLike> | Iterable<GLsizei>, countsOffset: number, drawcount: GLsizei): void;
  rysujWieleElementówInstancjamiWEBGL(mode: GLenum, countsList: Int32Array<ArrayBufferLike> | GLsizei[], countsOffset: number, type: GLenum, offsetsList: Int32Array<ArrayBufferLike> | GLsizei[], offsetsOffset: number, instanceCountsList: Int32Array<ArrayBufferLike> | GLsizei[], instanceCountsOffset: number, drawcount: GLsizei): void;
  rysujWieleElementówInstancjamiWEBGL(mode: GLenum, countsList: Int32Array<ArrayBufferLike> | Iterable<GLsizei>, countsOffset: number, type: GLenum, offsetsList: Int32Array<ArrayBufferLike> | Iterable<GLsizei>, offsetsOffset: number, instanceCountsList: Int32Array<ArrayBufferLike> | Iterable<GLsizei>, instanceCountsOffset: number, drawcount: GLsizei): void;
  rysujWieleElementówWEBGL(mode: GLenum, countsList: Int32Array<ArrayBufferLike> | GLsizei[], countsOffset: number, type: GLenum, offsetsList: Int32Array<ArrayBufferLike> | GLsizei[], offsetsOffset: number, drawcount: GLsizei): void;
  rysujWieleElementówWEBGL(mode: GLenum, countsList: Int32Array<ArrayBufferLike> | Iterable<GLsizei>, countsOffset: number, type: GLenum, offsetsList: Int32Array<ArrayBufferLike> | Iterable<GLsizei>, offsetsOffset: number, drawcount: GLsizei): void;
}
interface We_WebTransportCloseInfo {
  kodZamknięcia?: WebTransportCloseInfo['closeCode'];
  powód?: WebTransportCloseInfo['reason'];
}
interface Wy_WebTransportCloseInfo {
  readonly kodZamknięcia?: WebTransportCloseInfo['closeCode'];
  readonly powód?: WebTransportCloseInfo['reason'];
}
interface We_WebTransportSendStreamOptions {
  kolejnośćWysyłania?: WebTransportSendStreamOptions['sendOrder'];
}
interface We_WindowPostMessageOptions {
  źródłoDocelowe?: WindowPostMessageOptions['targetOrigin'];
  przenoszone?: WindowPostMessageOptions['transfer'];
}
interface We_IdleRequestOptions {
  limitCzasu?: IdleRequestOptions['timeout'];
}
interface We_ImageBitmapOptions {
  konwersjaPrzestrzeniBarw?: ImageBitmapOptions['colorSpaceConversion'];
  orientacjaObrazu?: ImageBitmapOptions['imageOrientation'];
  wstępneMnożenieAlfa?: ImageBitmapOptions['premultiplyAlpha'];
  nowaWysokość?: ImageBitmapOptions['resizeHeight'];
  jakośćSkalowania?: ImageBitmapOptions['resizeQuality'];
  nowaSzerokość?: ImageBitmapOptions['resizeWidth'];
}
interface We_RequestInit {
  treść?: RequestInit['body'];
  pamięćPodręczna?: RequestInit['cache'];
  daneUwierzytelniające?: RequestInit['credentials'];
  nagłówki?: RequestInit['headers'];
  integralność?: RequestInit['integrity'];
  podtrzymajPołączenie?: RequestInit['keepalive'];
  metoda?: RequestInit['method'];
  tryb?: RequestInit['mode'];
  priorytet?: RequestInit['priority'];
  przekierowanie?: RequestInit['redirect'];
  stronaOdsyłająca?: RequestInit['referrer'];
  politykaOdsyłacza?: RequestInit['referrerPolicy'];
  sygnał?: RequestInit['signal'];
  okno?: RequestInit['window'];
}
interface We_WorkletOptions {
  daneUwierzytelniające?: WorkletOptions['credentials'];
}
interface We_AnalyserOptions {
  rozmiarFFT?: AnalyserOptions['fftSize'];
  maksDecybele?: AnalyserOptions['maxDecibels'];
  minDecybele?: AnalyserOptions['minDecibels'];
  stałaCzasowaWygładzania?: AnalyserOptions['smoothingTimeConstant'];
  liczbaKanałów?: AnalyserOptions['channelCount'];
  trybLiczbyKanałów?: AnalyserOptions['channelCountMode'];
  interpretacjaKanałów?: AnalyserOptions['channelInterpretation'];
}
interface We_AnimationEventInit {
  nazwaAnimacji?: AnimationEventInit['animationName'];
  upłyniętyCzas?: AnimationEventInit['elapsedTime'];
  pseudoelement?: AnimationEventInit['pseudoElement'];
  propagujeSięWGórę?: AnimationEventInit['bubbles'];
  możnaAnulować?: AnimationEventInit['cancelable'];
  przekraczaGraniceCienia?: AnimationEventInit['composed'];
}
interface We_AnimationPlaybackEventInit {
  bieżącyCzas?: AnimationPlaybackEventInit['currentTime'];
  czasNaOsi?: AnimationPlaybackEventInit['timelineTime'];
  propagujeSięWGórę?: AnimationPlaybackEventInit['bubbles'];
  możnaAnulować?: AnimationPlaybackEventInit['cancelable'];
  przekraczaGraniceCienia?: AnimationPlaybackEventInit['composed'];
}
interface We_AudioBufferOptions {
  długość: AudioBufferOptions['length'];
  ilośćKanałów?: AudioBufferOptions['numberOfChannels'];
  częstotliwośćPróbkowania: AudioBufferOptions['sampleRate'];
}
interface We_AudioBufferSourceOptions {
  bufor?: AudioBufferSourceOptions['buffer'];
  odstrojenie?: AudioBufferSourceOptions['detune'];
  zapętlenie?: AudioBufferSourceOptions['loop'];
  koniecPętli?: AudioBufferSourceOptions['loopEnd'];
  początekPętli?: AudioBufferSourceOptions['loopStart'];
  prędkośćOdtwarzania?: AudioBufferSourceOptions['playbackRate'];
}
interface We_AudioContextOptions {
  wskazówkaOpóźnienia?: AudioContextOptions['latencyHint'];
  częstotliwośćPróbkowania?: AudioContextOptions['sampleRate'];
}
interface We_AudioDataInit {
  dane: AudioDataInit['data'];
  format: AudioDataInit['format'];
  ilośćKanałów: AudioDataInit['numberOfChannels'];
  liczbaRamekDźwięku: AudioDataInit['numberOfFrames'];
  częstotliwośćPróbkowania: AudioDataInit['sampleRate'];
  sygnaturaCzasowa: AudioDataInit['timestamp'];
  przenoszone?: AudioDataInit['transfer'];
}
interface We_AudioDecoderInit {
  błąd: AudioDecoderInit['error'];
  wynikWyjściowy: AudioDecoderInit['output'];
}
interface Wy_AudioDecoderSupport {
  readonly konfiguracja?: (AudioDecoderConfig & polskie.Wy_AudioDecoderConfig);
  readonly czyObsługiwane?: AudioDecoderSupport['supported'];
}
interface We_AudioEncoderInit {
  błąd: AudioEncoderInit['error'];
  wynikWyjściowy: EncodedAudioChunkOutputCallback;
}
interface Wy_AudioEncoderSupport {
  readonly konfiguracja?: (AudioEncoderConfig & polskie.Wy_AudioEncoderConfig);
  readonly czyObsługiwane?: AudioEncoderSupport['supported'];
}
interface We_AudioProcessingEventInit {
  buforWejściowy: AudioProcessingEventInit['inputBuffer'];
  buforWyjściowy: AudioProcessingEventInit['outputBuffer'];
  czasOdtwarzania: AudioProcessingEventInit['playbackTime'];
  propagujeSięWGórę?: AudioProcessingEventInit['bubbles'];
  możnaAnulować?: AudioProcessingEventInit['cancelable'];
  przekraczaGraniceCienia?: AudioProcessingEventInit['composed'];
}
interface We_AudioWorkletNodeOptions {
  liczbaWejść?: AudioWorkletNodeOptions['numberOfInputs'];
  liczbaWyjść?: AudioWorkletNodeOptions['numberOfOutputs'];
  liczbaKanałówWyjścia?: AudioWorkletNodeOptions['outputChannelCount'];
  daneParametrów?: AudioWorkletNodeOptions['parameterData'];
  opcjeProcesora?: AudioWorkletNodeOptions['processorOptions'];
  liczbaKanałów?: AudioWorkletNodeOptions['channelCount'];
  trybLiczbyKanałów?: AudioWorkletNodeOptions['channelCountMode'];
  interpretacjaKanałów?: AudioWorkletNodeOptions['channelInterpretation'];
}
interface We_BiquadFilterOptions {
  Q?: BiquadFilterOptions['Q'];
  odstrojenie?: BiquadFilterOptions['detune'];
  częstotliwość?: BiquadFilterOptions['frequency'];
  wzmocnienie?: BiquadFilterOptions['gain'];
  typ?: BiquadFilterOptions['type'];
  liczbaKanałów?: BiquadFilterOptions['channelCount'];
  trybLiczbyKanałów?: BiquadFilterOptions['channelCountMode'];
  interpretacjaKanałów?: BiquadFilterOptions['channelInterpretation'];
}
interface We_BlobPropertyBag {
  zakończeniaWierszy?: BlobPropertyBag['endings'];
  typ?: BlobPropertyBag['type'];
}
interface We_BlobEventInit {
  dane: BlobEventInit['data'];
  kodCzasowy?: BlobEventInit['timecode'];
  propagujeSięWGórę?: BlobEventInit['bubbles'];
  możnaAnulować?: BlobEventInit['cancelable'];
  przekraczaGraniceCienia?: BlobEventInit['composed'];
}
interface We_QueuingStrategyInit {
  limitZapełnienia: QueuingStrategyInit['highWaterMark'];
}
interface We_CSSMatrixComponentOptions {
  czy2D?: CSSMatrixComponentOptions['is2D'];
}
interface We_CSSStyleSheetInit {
  adresBazowy?: CSSStyleSheetInit['baseURL'];
  wyłączony?: CSSStyleSheetInit['disabled'];
  media?: CSSStyleSheetInit['media'];
}
interface We_ChannelMergerOptions {
  liczbaWejść?: ChannelMergerOptions['numberOfInputs'];
  liczbaKanałów?: ChannelMergerOptions['channelCount'];
  trybLiczbyKanałów?: ChannelMergerOptions['channelCountMode'];
  interpretacjaKanałów?: ChannelMergerOptions['channelInterpretation'];
}
interface We_ChannelSplitterOptions {
  liczbaWyjść?: ChannelSplitterOptions['numberOfOutputs'];
  liczbaKanałów?: ChannelSplitterOptions['channelCount'];
  trybLiczbyKanałów?: ChannelSplitterOptions['channelCountMode'];
  interpretacjaKanałów?: ChannelSplitterOptions['channelInterpretation'];
}
interface We_ClipboardEventInit {
  daneSchowka?: ClipboardEventInit['clipboardData'];
  propagujeSięWGórę?: ClipboardEventInit['bubbles'];
  możnaAnulować?: ClipboardEventInit['cancelable'];
  przekraczaGraniceCienia?: ClipboardEventInit['composed'];
}
interface We_ClipboardItemOptions {
  stylPrezentacji?: ClipboardItemOptions['presentationStyle'];
}
interface We_CloseEventInit {
  kod?: CloseEventInit['code'];
  powód?: CloseEventInit['reason'];
  zamkniętoCzysto?: CloseEventInit['wasClean'];
  propagujeSięWGórę?: CloseEventInit['bubbles'];
  możnaAnulować?: CloseEventInit['cancelable'];
  przekraczaGraniceCienia?: CloseEventInit['composed'];
}
interface We_CompositionEventInit {
  dane?: CompositionEventInit['data'];
  szczegół?: CompositionEventInit['detail'];
  widok?: CompositionEventInit['view'];
  któryKlawisz?: CompositionEventInit['which'];
  propagujeSięWGórę?: CompositionEventInit['bubbles'];
  możnaAnulować?: CompositionEventInit['cancelable'];
  przekraczaGraniceCienia?: CompositionEventInit['composed'];
}
interface We_ConstantSourceOptions {
  przesunięcie?: ConstantSourceOptions['offset'];
}
interface We_ContentVisibilityAutoStateChangeEventInit {
  pominięty?: ContentVisibilityAutoStateChangeEventInit['skipped'];
  propagujeSięWGórę?: ContentVisibilityAutoStateChangeEventInit['bubbles'];
  możnaAnulować?: ContentVisibilityAutoStateChangeEventInit['cancelable'];
  przekraczaGraniceCienia?: ContentVisibilityAutoStateChangeEventInit['composed'];
}
interface We_ConvolverOptions {
  bufor?: ConvolverOptions['buffer'];
  wyłączNormalizację?: ConvolverOptions['disableNormalization'];
  liczbaKanałów?: ConvolverOptions['channelCount'];
  trybLiczbyKanałów?: ConvolverOptions['channelCountMode'];
  interpretacjaKanałów?: ConvolverOptions['channelInterpretation'];
}
interface We_CookieChangeEventInit {
  zmienione?: CookieList;
  skasowane?: CookieList;
  propagujeSięWGórę?: CookieChangeEventInit['bubbles'];
  możnaAnulować?: CookieChangeEventInit['cancelable'];
  przekraczaGraniceCienia?: CookieChangeEventInit['composed'];
}
interface We_CustomEventInit<T = any> {
  szczegół?: CustomEventInit<T>['detail'];
  propagujeSięWGórę?: CustomEventInit<T>['bubbles'];
  możnaAnulować?: CustomEventInit<T>['cancelable'];
  przekraczaGraniceCienia?: CustomEventInit<T>['composed'];
}
interface We_DOMQuadInit {
  p1?: (DOMPointInit | polskie.We_DOMPointInit);
  p2?: (DOMPointInit | polskie.We_DOMPointInit);
  p3?: (DOMPointInit | polskie.We_DOMPointInit);
  p4?: (DOMPointInit | polskie.We_DOMPointInit);
}
interface We_DOMRectInit {
  wysokość?: DOMRectInit['height'];
  szerokość?: DOMRectInit['width'];
  x?: DOMRectInit['x'];
  y?: DOMRectInit['y'];
}
interface We_DelayOptions {
  czasOpóźnienia?: DelayOptions['delayTime'];
  maksOpóźnienie?: DelayOptions['maxDelayTime'];
  liczbaKanałów?: DelayOptions['channelCount'];
  trybLiczbyKanałów?: DelayOptions['channelCountMode'];
  interpretacjaKanałów?: DelayOptions['channelInterpretation'];
}
interface We_DeviceMotionEventInit {
  przyspieszenie?: (DeviceMotionEventAccelerationInit | polskie.We_DeviceMotionEventAccelerationInit);
  przyspieszenieZGrawitacją?: (DeviceMotionEventAccelerationInit | polskie.We_DeviceMotionEventAccelerationInit);
  odstępCzasu?: DeviceMotionEventInit['interval'];
  szybkośćObrotu?: (DeviceMotionEventRotationRateInit | polskie.We_DeviceMotionEventRotationRateInit);
  propagujeSięWGórę?: DeviceMotionEventInit['bubbles'];
  możnaAnulować?: DeviceMotionEventInit['cancelable'];
  przekraczaGraniceCienia?: DeviceMotionEventInit['composed'];
}
interface We_DeviceOrientationEventInit {
  bezwzględny?: DeviceOrientationEventInit['absolute'];
  alfa?: DeviceOrientationEventInit['alpha'];
  beta?: DeviceOrientationEventInit['beta'];
  gamma?: DeviceOrientationEventInit['gamma'];
  propagujeSięWGórę?: DeviceOrientationEventInit['bubbles'];
  możnaAnulować?: DeviceOrientationEventInit['cancelable'];
  przekraczaGraniceCienia?: DeviceOrientationEventInit['composed'];
}
interface We_DocumentTimelineOptions {
  czasPoczątkowy?: DocumentTimelineOptions['originTime'];
}
interface We_DragEventInit {
  przesyłDanych?: DragEventInit['dataTransfer'];
  przycisk?: DragEventInit['button'];
  przyciski?: DragEventInit['buttons'];
  pozycjaX?: DragEventInit['clientX'];
  pozycjaY?: DragEventInit['clientY'];
  ruchX?: DragEventInit['movementX'];
  ruchY?: DragEventInit['movementY'];
  powiązanyCel?: DragEventInit['relatedTarget'];
  pozycjaNaEkranieX?: DragEventInit['screenX'];
  pozycjaNaEkranieY?: DragEventInit['screenY'];
  zAlt?: DragEventInit['altKey'];
  zCtrl?: DragEventInit['ctrlKey'];
  zMeta?: DragEventInit['metaKey'];
  modyfikatorAltGraph?: DragEventInit['modifierAltGraph'];
  modyfikatorCapsLock?: DragEventInit['modifierCapsLock'];
  modyfikatorFn?: DragEventInit['modifierFn'];
  modyfikatorFnLock?: DragEventInit['modifierFnLock'];
  modyfikatorHyper?: DragEventInit['modifierHyper'];
  modyfikatorNumLock?: DragEventInit['modifierNumLock'];
  modyfikatorScrollLock?: DragEventInit['modifierScrollLock'];
  modyfikatorSuper?: DragEventInit['modifierSuper'];
  modyfikatorSymbol?: DragEventInit['modifierSymbol'];
  modyfikatorSymbolLock?: DragEventInit['modifierSymbolLock'];
  zShift?: DragEventInit['shiftKey'];
  szczegół?: DragEventInit['detail'];
  widok?: DragEventInit['view'];
  któryKlawisz?: DragEventInit['which'];
  propagujeSięWGórę?: DragEventInit['bubbles'];
  możnaAnulować?: DragEventInit['cancelable'];
  przekraczaGraniceCienia?: DragEventInit['composed'];
}
interface We_DynamicsCompressorOptions {
  atak?: DynamicsCompressorOptions['attack'];
  kolanoCharakterystyki?: DynamicsCompressorOptions['knee'];
  współczynnik?: DynamicsCompressorOptions['ratio'];
  wybrzmiewanie?: DynamicsCompressorOptions['release'];
  próg?: DynamicsCompressorOptions['threshold'];
  liczbaKanałów?: DynamicsCompressorOptions['channelCount'];
  trybLiczbyKanałów?: DynamicsCompressorOptions['channelCountMode'];
  interpretacjaKanałów?: DynamicsCompressorOptions['channelInterpretation'];
}
interface We_EncodedAudioChunkInit {
  dane: EncodedAudioChunkInit['data'];
  czasTrwania?: EncodedAudioChunkInit['duration'];
  sygnaturaCzasowa: EncodedAudioChunkInit['timestamp'];
  przenoszone?: EncodedAudioChunkInit['transfer'];
  typ: EncodedAudioChunkInit['type'];
}
interface We_EncodedVideoChunkInit {
  dane: EncodedVideoChunkInit['data'];
  czasTrwania?: EncodedVideoChunkInit['duration'];
  sygnaturaCzasowa: EncodedVideoChunkInit['timestamp'];
  typ: EncodedVideoChunkInit['type'];
}
interface We_ErrorEventInit {
  numerKolumnyBłędu?: ErrorEventInit['colno'];
  błąd?: ErrorEventInit['error'];
  nazwaPliku?: ErrorEventInit['filename'];
  numerWierszaBłędu?: ErrorEventInit['lineno'];
  komunikat?: ErrorEventInit['message'];
  propagujeSięWGórę?: ErrorEventInit['bubbles'];
  możnaAnulować?: ErrorEventInit['cancelable'];
  przekraczaGraniceCienia?: ErrorEventInit['composed'];
}
interface We_EventInit {
  propagujeSięWGórę?: EventInit['bubbles'];
  możnaAnulować?: EventInit['cancelable'];
  przekraczaGraniceCienia?: EventInit['composed'];
}
interface We_EventSourceInit {
  zDanymiUwierzytelniającymi?: EventSourceInit['withCredentials'];
}
interface We_FilePropertyBag {
  ostatniaModyfikacja?: FilePropertyBag['lastModified'];
  zakończeniaWierszy?: FilePropertyBag['endings'];
  typ?: FilePropertyBag['type'];
}
interface We_FocusEventInit {
  powiązanyCel?: FocusEventInit['relatedTarget'];
  szczegół?: FocusEventInit['detail'];
  widok?: FocusEventInit['view'];
  któryKlawisz?: FocusEventInit['which'];
  propagujeSięWGórę?: FocusEventInit['bubbles'];
  możnaAnulować?: FocusEventInit['cancelable'];
  przekraczaGraniceCienia?: FocusEventInit['composed'];
}
interface We_FontFaceDescriptors {
  nadpisanieWznosu?: FontFaceDescriptors['ascentOverride'];
  nadpisanieZejścia?: FontFaceDescriptors['descentOverride'];
  wyświetlanie?: FontFaceDescriptors['display'];
  ustawieniaFunkcji?: FontFaceDescriptors['featureSettings'];
  nadpisanieInterlinii?: FontFaceDescriptors['lineGapOverride'];
  rozciągnięcie?: FontFaceDescriptors['stretch'];
  styl?: FontFaceDescriptors['style'];
  zakresUnikodu?: FontFaceDescriptors['unicodeRange'];
  grubość?: FontFaceDescriptors['weight'];
}
interface We_FontFaceSetLoadEventInit {
  krojeCzcionek?: FontFaceSetLoadEventInit['fontfaces'];
  propagujeSięWGórę?: FontFaceSetLoadEventInit['bubbles'];
  możnaAnulować?: FontFaceSetLoadEventInit['cancelable'];
  przekraczaGraniceCienia?: FontFaceSetLoadEventInit['composed'];
}
interface We_FormDataEventInit {
  daneFormularza: FormDataEventInit['formData'];
  propagujeSięWGórę?: FormDataEventInit['bubbles'];
  możnaAnulować?: FormDataEventInit['cancelable'];
  przekraczaGraniceCienia?: FormDataEventInit['composed'];
}
interface We_GainOptions {
  wzmocnienie?: GainOptions['gain'];
  liczbaKanałów?: GainOptions['channelCount'];
  trybLiczbyKanałów?: GainOptions['channelCountMode'];
  interpretacjaKanałów?: GainOptions['channelInterpretation'];
}
interface We_GamepadEventInit {
  kontrolerGier: GamepadEventInit['gamepad'];
  propagujeSięWGórę?: GamepadEventInit['bubbles'];
  możnaAnulować?: GamepadEventInit['cancelable'];
  przekraczaGraniceCienia?: GamepadEventInit['composed'];
}
interface We_HashChangeEventInit {
  nowyURL?: HashChangeEventInit['newURL'];
  staryURL?: HashChangeEventInit['oldURL'];
  propagujeSięWGórę?: HashChangeEventInit['bubbles'];
  możnaAnulować?: HashChangeEventInit['cancelable'];
  przekraczaGraniceCienia?: HashChangeEventInit['composed'];
}
interface We_IDBVersionChangeEventInit {
  nowaWersja?: IDBVersionChangeEventInit['newVersion'];
  staraWersja?: IDBVersionChangeEventInit['oldVersion'];
  propagujeSięWGórę?: IDBVersionChangeEventInit['bubbles'];
  możnaAnulować?: IDBVersionChangeEventInit['cancelable'];
  przekraczaGraniceCienia?: IDBVersionChangeEventInit['composed'];
}
interface We_IIRFilterOptions {
  sprzężenieZwrotne: IIRFilterOptions['feedback'];
  sprzężenieWyprzedzające: IIRFilterOptions['feedforward'];
  liczbaKanałów?: IIRFilterOptions['channelCount'];
  trybLiczbyKanałów?: IIRFilterOptions['channelCountMode'];
  interpretacjaKanałów?: IIRFilterOptions['channelInterpretation'];
}
interface We_ImageDecoderInit {
  konwersjaPrzestrzeniBarw?: ImageDecoderInit['colorSpaceConversion'];
  dane: ImageDecoderInit['data'];
  pożądanaWysokość?: ImageDecoderInit['desiredHeight'];
  pożądanaSzerokość?: ImageDecoderInit['desiredWidth'];
  preferujAnimację?: ImageDecoderInit['preferAnimation'];
  przenoszone?: ImageDecoderInit['transfer'];
  typ: ImageDecoderInit['type'];
}
interface We_InputEventInit {
  dane?: InputEventInit['data'];
  przesyłDanych?: InputEventInit['dataTransfer'];
  typWprowadzania?: InputEventInit['inputType'];
  czyTrwaKompozycja?: InputEventInit['isComposing'];
  zakresyDocelowe?: InputEventInit['targetRanges'];
  szczegół?: InputEventInit['detail'];
  widok?: InputEventInit['view'];
  któryKlawisz?: InputEventInit['which'];
  propagujeSięWGórę?: InputEventInit['bubbles'];
  możnaAnulować?: InputEventInit['cancelable'];
  przekraczaGraniceCienia?: InputEventInit['composed'];
}
interface We_IntersectionObserverInit {
  korzeńWędrówki?: IntersectionObserverInit['root'];
  marginesKorzenia?: IntersectionObserverInit['rootMargin'];
  próg?: IntersectionObserverInit['threshold'];
}
interface We_KeyboardEventInit {
  kodZnakowy?: KeyboardEventInit['charCode'];
  kodKlawisza?: KeyboardEventInit['code'];
  czyTrwaKompozycja?: KeyboardEventInit['isComposing'];
  klawisz?: KeyboardEventInit['key'];
  numerKlawisza?: KeyboardEventInit['keyCode'];
  lokalizacja?: KeyboardEventInit['location'];
  powtórzony?: KeyboardEventInit['repeat'];
  zAlt?: KeyboardEventInit['altKey'];
  zCtrl?: KeyboardEventInit['ctrlKey'];
  zMeta?: KeyboardEventInit['metaKey'];
  modyfikatorAltGraph?: KeyboardEventInit['modifierAltGraph'];
  modyfikatorCapsLock?: KeyboardEventInit['modifierCapsLock'];
  modyfikatorFn?: KeyboardEventInit['modifierFn'];
  modyfikatorFnLock?: KeyboardEventInit['modifierFnLock'];
  modyfikatorHyper?: KeyboardEventInit['modifierHyper'];
  modyfikatorNumLock?: KeyboardEventInit['modifierNumLock'];
  modyfikatorScrollLock?: KeyboardEventInit['modifierScrollLock'];
  modyfikatorSuper?: KeyboardEventInit['modifierSuper'];
  modyfikatorSymbol?: KeyboardEventInit['modifierSymbol'];
  modyfikatorSymbolLock?: KeyboardEventInit['modifierSymbolLock'];
  zShift?: KeyboardEventInit['shiftKey'];
  szczegół?: KeyboardEventInit['detail'];
  widok?: KeyboardEventInit['view'];
  któryKlawisz?: KeyboardEventInit['which'];
  propagujeSięWGórę?: KeyboardEventInit['bubbles'];
  możnaAnulować?: KeyboardEventInit['cancelable'];
  przekraczaGraniceCienia?: KeyboardEventInit['composed'];
}
interface We_KeyframeEffectOptions {
  sposóbSkładania?: KeyframeEffectOptions['composite'];
  składaniePowtórzeń?: KeyframeEffectOptions['iterationComposite'];
  pseudoelement?: KeyframeEffectOptions['pseudoElement'];
  opóźnienie?: KeyframeEffectOptions['delay'];
  kierunek?: KeyframeEffectOptions['direction'];
  czasTrwania?: KeyframeEffectOptions['duration'];
  wygładzanieRuchu?: KeyframeEffectOptions['easing'];
  opóźnienieKońcowe?: KeyframeEffectOptions['endDelay'];
  wypełnij?: KeyframeEffectOptions['fill'];
  początekPowtórzeń?: KeyframeEffectOptions['iterationStart'];
  liczbaPowtórzeń?: KeyframeEffectOptions['iterations'];
  prędkośćOdtwarzania?: KeyframeEffectOptions['playbackRate'];
}
interface We_MIDIConnectionEventInit {
  port?: MIDIConnectionEventInit['port'];
  propagujeSięWGórę?: MIDIConnectionEventInit['bubbles'];
  możnaAnulować?: MIDIConnectionEventInit['cancelable'];
  przekraczaGraniceCienia?: MIDIConnectionEventInit['composed'];
}
interface We_MIDIMessageEventInit {
  dane?: MIDIMessageEventInit['data'];
  propagujeSięWGórę?: MIDIMessageEventInit['bubbles'];
  możnaAnulować?: MIDIMessageEventInit['cancelable'];
  przekraczaGraniceCienia?: MIDIMessageEventInit['composed'];
}
interface We_MediaElementAudioSourceOptions {
  elementMediów: MediaElementAudioSourceOptions['mediaElement'];
}
interface We_MediaEncryptedEventInit {
  daneInicjalizacji?: MediaEncryptedEventInit['initData'];
  typDanychInicjalizacji?: MediaEncryptedEventInit['initDataType'];
  propagujeSięWGórę?: MediaEncryptedEventInit['bubbles'];
  możnaAnulować?: MediaEncryptedEventInit['cancelable'];
  przekraczaGraniceCienia?: MediaEncryptedEventInit['composed'];
}
interface We_MediaKeyMessageEventInit {
  komunikat: MediaKeyMessageEventInit['message'];
  typWiadomości: MediaKeyMessageEventInit['messageType'];
  propagujeSięWGórę?: MediaKeyMessageEventInit['bubbles'];
  możnaAnulować?: MediaKeyMessageEventInit['cancelable'];
  przekraczaGraniceCienia?: MediaKeyMessageEventInit['composed'];
}
interface We_MediaMetadataInit {
  album?: MediaMetadataInit['album'];
  wykonawca?: MediaMetadataInit['artist'];
  okładka?: (MediaImage | polskie.We_MediaImage)[];
  tytuł?: MediaMetadataInit['title'];
}
interface We_MediaQueryListEventInit {
  pasuje?: MediaQueryListEventInit['matches'];
  media?: MediaQueryListEventInit['media'];
  propagujeSięWGórę?: MediaQueryListEventInit['bubbles'];
  możnaAnulować?: MediaQueryListEventInit['cancelable'];
  przekraczaGraniceCienia?: MediaQueryListEventInit['composed'];
}
interface We_MediaRecorderOptions {
  bityDźwiękuNaSekundę?: MediaRecorderOptions['audioBitsPerSecond'];
  bityNaSekundę?: MediaRecorderOptions['bitsPerSecond'];
  typMIME?: MediaRecorderOptions['mimeType'];
  bityWideoNaSekundę?: MediaRecorderOptions['videoBitsPerSecond'];
}
interface We_AudioNodeOptions {
  liczbaKanałów?: AudioNodeOptions['channelCount'];
  trybLiczbyKanałów?: AudioNodeOptions['channelCountMode'];
  interpretacjaKanałów?: AudioNodeOptions['channelInterpretation'];
}
interface We_MediaStreamAudioSourceOptions {
  strumieńMediów: MediaStreamAudioSourceOptions['mediaStream'];
}
interface We_MediaStreamTrackEventInit {
  ścieżkaMediów: MediaStreamTrackEventInit['track'];
  propagujeSięWGórę?: MediaStreamTrackEventInit['bubbles'];
  możnaAnulować?: MediaStreamTrackEventInit['cancelable'];
  przekraczaGraniceCienia?: MediaStreamTrackEventInit['composed'];
}
interface We_MessageEventInit<T = any> {
  dane?: MessageEventInit<T>['data'];
  idOstatniegoZdarzenia?: MessageEventInit<T>['lastEventId'];
  pochodzenie?: MessageEventInit<T>['origin'];
  porty?: MessageEventInit<T>['ports'];
  źródło?: MessageEventInit<T>['source'];
  propagujeSięWGórę?: MessageEventInit<T>['bubbles'];
  możnaAnulować?: MessageEventInit<T>['cancelable'];
  przekraczaGraniceCienia?: MessageEventInit<T>['composed'];
}
interface We_MouseEventInit {
  przycisk?: MouseEventInit['button'];
  przyciski?: MouseEventInit['buttons'];
  pozycjaX?: MouseEventInit['clientX'];
  pozycjaY?: MouseEventInit['clientY'];
  ruchX?: MouseEventInit['movementX'];
  ruchY?: MouseEventInit['movementY'];
  powiązanyCel?: MouseEventInit['relatedTarget'];
  pozycjaNaEkranieX?: MouseEventInit['screenX'];
  pozycjaNaEkranieY?: MouseEventInit['screenY'];
  zAlt?: MouseEventInit['altKey'];
  zCtrl?: MouseEventInit['ctrlKey'];
  zMeta?: MouseEventInit['metaKey'];
  modyfikatorAltGraph?: MouseEventInit['modifierAltGraph'];
  modyfikatorCapsLock?: MouseEventInit['modifierCapsLock'];
  modyfikatorFn?: MouseEventInit['modifierFn'];
  modyfikatorFnLock?: MouseEventInit['modifierFnLock'];
  modyfikatorHyper?: MouseEventInit['modifierHyper'];
  modyfikatorNumLock?: MouseEventInit['modifierNumLock'];
  modyfikatorScrollLock?: MouseEventInit['modifierScrollLock'];
  modyfikatorSuper?: MouseEventInit['modifierSuper'];
  modyfikatorSymbol?: MouseEventInit['modifierSymbol'];
  modyfikatorSymbolLock?: MouseEventInit['modifierSymbolLock'];
  zShift?: MouseEventInit['shiftKey'];
  szczegół?: MouseEventInit['detail'];
  widok?: MouseEventInit['view'];
  któryKlawisz?: MouseEventInit['which'];
  propagujeSięWGórę?: MouseEventInit['bubbles'];
  możnaAnulować?: MouseEventInit['cancelable'];
  przekraczaGraniceCienia?: MouseEventInit['composed'];
}
interface We_OfflineAudioCompletionEventInit {
  wyrenderowanyBufor: OfflineAudioCompletionEventInit['renderedBuffer'];
  propagujeSięWGórę?: OfflineAudioCompletionEventInit['bubbles'];
  możnaAnulować?: OfflineAudioCompletionEventInit['cancelable'];
  przekraczaGraniceCienia?: OfflineAudioCompletionEventInit['composed'];
}
interface We_OfflineAudioContextOptions {
  długość: OfflineAudioContextOptions['length'];
  ilośćKanałów?: OfflineAudioContextOptions['numberOfChannels'];
  częstotliwośćPróbkowania: OfflineAudioContextOptions['sampleRate'];
}
interface We_OscillatorOptions {
  odstrojenie?: OscillatorOptions['detune'];
  częstotliwość?: OscillatorOptions['frequency'];
  falaOkresowa?: OscillatorOptions['periodicWave'];
  typ?: OscillatorOptions['type'];
  liczbaKanałów?: OscillatorOptions['channelCount'];
  trybLiczbyKanałów?: OscillatorOptions['channelCountMode'];
  interpretacjaKanałów?: OscillatorOptions['channelInterpretation'];
}
interface We_PageRevealEventInit {
  przejścieWidoku?: PageRevealEventInit['viewTransition'];
  propagujeSięWGórę?: PageRevealEventInit['bubbles'];
  możnaAnulować?: PageRevealEventInit['cancelable'];
  przekraczaGraniceCienia?: PageRevealEventInit['composed'];
}
interface We_PageSwapEventInit {
  aktywacja?: PageSwapEventInit['activation'];
  przejścieWidoku?: PageSwapEventInit['viewTransition'];
  propagujeSięWGórę?: PageSwapEventInit['bubbles'];
  możnaAnulować?: PageSwapEventInit['cancelable'];
  przekraczaGraniceCienia?: PageSwapEventInit['composed'];
}
interface We_PageTransitionEventInit {
  czyUtrwalone?: PageTransitionEventInit['persisted'];
  propagujeSięWGórę?: PageTransitionEventInit['bubbles'];
  możnaAnulować?: PageTransitionEventInit['cancelable'];
  przekraczaGraniceCienia?: PageTransitionEventInit['composed'];
}
interface We_PannerOptions {
  wewnętrznyKątStożka?: PannerOptions['coneInnerAngle'];
  zewnętrznyKątStożka?: PannerOptions['coneOuterAngle'];
  zewnętrzneWzmocnienieStożka?: PannerOptions['coneOuterGain'];
  modelOdległości?: PannerOptions['distanceModel'];
  maksOdległość?: PannerOptions['maxDistance'];
  orientacjaX?: PannerOptions['orientationX'];
  orientacjaY?: PannerOptions['orientationY'];
  orientacjaZ?: PannerOptions['orientationZ'];
  modelPanoramowania?: PannerOptions['panningModel'];
  pozycjaDźwiękuX?: PannerOptions['positionX'];
  pozycjaDźwiękuY?: PannerOptions['positionY'];
  pozycjaDźwiękuZ?: PannerOptions['positionZ'];
  odległośćOdniesienia?: PannerOptions['refDistance'];
  współczynnikZanikania?: PannerOptions['rolloffFactor'];
  liczbaKanałów?: PannerOptions['channelCount'];
  trybLiczbyKanałów?: PannerOptions['channelCountMode'];
  interpretacjaKanałów?: PannerOptions['channelInterpretation'];
}
interface We_PaymentMethodChangeEventInit {
  szczegółyMetody?: PaymentMethodChangeEventInit['methodDetails'];
  nazwaMetody?: PaymentMethodChangeEventInit['methodName'];
  propagujeSięWGórę?: PaymentMethodChangeEventInit['bubbles'];
  możnaAnulować?: PaymentMethodChangeEventInit['cancelable'];
  przekraczaGraniceCienia?: PaymentMethodChangeEventInit['composed'];
}
interface We_PaymentMethodData {
  dane?: PaymentMethodData['data'];
  obsługiwaneMetody: PaymentMethodData['supportedMethods'];
}
interface We_PaymentDetailsInit {
  id?: PaymentDetailsInit['id'];
  łącznie: (PaymentItem | polskie.We_PaymentItem);
  pozycjeWyświetlane?: (PaymentItem | polskie.We_PaymentItem)[];
  modyfikatory?: (PaymentDetailsModifier | polskie.We_PaymentDetailsModifier)[];
  opcjeDostawy?: (PaymentShippingOption | polskie.We_PaymentShippingOption)[];
}
interface We_PaymentOptions {
  poprośOEmailPłatnika?: PaymentOptions['requestPayerEmail'];
  poprośOImięPłatnika?: PaymentOptions['requestPayerName'];
  poprośOTelefonPłatnika?: PaymentOptions['requestPayerPhone'];
  poprośODostawę?: PaymentOptions['requestShipping'];
  typDostawy?: PaymentOptions['shippingType'];
}
interface We_PaymentRequestUpdateEventInit {
  propagujeSięWGórę?: PaymentRequestUpdateEventInit['bubbles'];
  możnaAnulować?: PaymentRequestUpdateEventInit['cancelable'];
  przekraczaGraniceCienia?: PaymentRequestUpdateEventInit['composed'];
}
interface We_PeriodicWaveOptions {
  urojone?: PeriodicWaveOptions['imag'];
  rzeczywiste?: PeriodicWaveOptions['real'];
  wyłączNormalizację?: PeriodicWaveOptions['disableNormalization'];
}
interface We_PictureInPictureEventInit {
  oknoObrazuWObrazie: PictureInPictureEventInit['pictureInPictureWindow'];
  propagujeSięWGórę?: PictureInPictureEventInit['bubbles'];
  możnaAnulować?: PictureInPictureEventInit['cancelable'];
  przekraczaGraniceCienia?: PictureInPictureEventInit['composed'];
}
interface We_PointerEventInit {
  kątWzniesienia?: PointerEventInit['altitudeAngle'];
  kątAzymutu?: PointerEventInit['azimuthAngle'];
  scaloneZdarzenia?: PointerEventInit['coalescedEvents'];
  wysokość?: PointerEventInit['height'];
  czyGłówny?: PointerEventInit['isPrimary'];
  idWskaźnika?: PointerEventInit['pointerId'];
  typWskaźnika?: PointerEventInit['pointerType'];
  przewidywaneZdarzenia?: PointerEventInit['predictedEvents'];
  nacisk?: PointerEventInit['pressure'];
  naciskStyczny?: PointerEventInit['tangentialPressure'];
  nachylenieX?: PointerEventInit['tiltX'];
  nachylenieY?: PointerEventInit['tiltY'];
  skręcenie?: PointerEventInit['twist'];
  szerokość?: PointerEventInit['width'];
  przycisk?: PointerEventInit['button'];
  przyciski?: PointerEventInit['buttons'];
  pozycjaX?: PointerEventInit['clientX'];
  pozycjaY?: PointerEventInit['clientY'];
  ruchX?: PointerEventInit['movementX'];
  ruchY?: PointerEventInit['movementY'];
  powiązanyCel?: PointerEventInit['relatedTarget'];
  pozycjaNaEkranieX?: PointerEventInit['screenX'];
  pozycjaNaEkranieY?: PointerEventInit['screenY'];
  zAlt?: PointerEventInit['altKey'];
  zCtrl?: PointerEventInit['ctrlKey'];
  zMeta?: PointerEventInit['metaKey'];
  modyfikatorAltGraph?: PointerEventInit['modifierAltGraph'];
  modyfikatorCapsLock?: PointerEventInit['modifierCapsLock'];
  modyfikatorFn?: PointerEventInit['modifierFn'];
  modyfikatorFnLock?: PointerEventInit['modifierFnLock'];
  modyfikatorHyper?: PointerEventInit['modifierHyper'];
  modyfikatorNumLock?: PointerEventInit['modifierNumLock'];
  modyfikatorScrollLock?: PointerEventInit['modifierScrollLock'];
  modyfikatorSuper?: PointerEventInit['modifierSuper'];
  modyfikatorSymbol?: PointerEventInit['modifierSymbol'];
  modyfikatorSymbolLock?: PointerEventInit['modifierSymbolLock'];
  zShift?: PointerEventInit['shiftKey'];
  szczegół?: PointerEventInit['detail'];
  widok?: PointerEventInit['view'];
  któryKlawisz?: PointerEventInit['which'];
  propagujeSięWGórę?: PointerEventInit['bubbles'];
  możnaAnulować?: PointerEventInit['cancelable'];
  przekraczaGraniceCienia?: PointerEventInit['composed'];
}
interface We_PopStateEventInit {
  stan?: PopStateEventInit['state'];
  propagujeSięWGórę?: PopStateEventInit['bubbles'];
  możnaAnulować?: PopStateEventInit['cancelable'];
  przekraczaGraniceCienia?: PopStateEventInit['composed'];
}
interface We_ProgressEventInit {
  długośćObliczalna?: ProgressEventInit['lengthComputable'];
  załadowany?: ProgressEventInit['loaded'];
  łącznie?: ProgressEventInit['total'];
  propagujeSięWGórę?: ProgressEventInit['bubbles'];
  możnaAnulować?: ProgressEventInit['cancelable'];
  przekraczaGraniceCienia?: ProgressEventInit['composed'];
}
interface We_PromiseRejectionEventInit {
  obietnica: PromiseRejectionEventInit['promise'];
  powód?: PromiseRejectionEventInit['reason'];
  propagujeSięWGórę?: PromiseRejectionEventInit['bubbles'];
  możnaAnulować?: PromiseRejectionEventInit['cancelable'];
  przekraczaGraniceCienia?: PromiseRejectionEventInit['composed'];
}
interface We_PublicKeyCredentialCreationOptions {
  atestacja?: PublicKeyCredentialCreationOptions['attestation'];
  wybórUwierzytelniacza?: (AuthenticatorSelectionCriteria | polskie.We_AuthenticatorSelectionCriteria);
  wyzwanie: PublicKeyCredentialCreationOptions['challenge'];
  wykluczonePoświadczenia?: (PublicKeyCredentialDescriptor | polskie.We_PublicKeyCredentialDescriptor)[];
  rozszerzenia?: (AuthenticationExtensionsClientInputs | polskie.We_AuthenticationExtensionsClientInputs);
  parametryPoświadczeńKluczaPublicznego: (PublicKeyCredentialParameters | polskie.We_PublicKeyCredentialParameters)[];
  stronaUfająca: (PublicKeyCredentialRpEntity | polskie.We_PublicKeyCredentialRpEntity);
  limitCzasu?: PublicKeyCredentialCreationOptions['timeout'];
  czasUżytkownika: (PublicKeyCredentialUserEntity | polskie.We_PublicKeyCredentialUserEntity);
}
interface Wy_PublicKeyCredentialCreationOptions {
  readonly atestacja?: PublicKeyCredentialCreationOptions['attestation'];
  readonly wybórUwierzytelniacza?: (AuthenticatorSelectionCriteria & polskie.Wy_AuthenticatorSelectionCriteria);
  readonly wyzwanie: PublicKeyCredentialCreationOptions['challenge'];
  readonly wykluczonePoświadczenia?: (PublicKeyCredentialDescriptor & polskie.Wy_PublicKeyCredentialDescriptor)[];
  readonly rozszerzenia?: (AuthenticationExtensionsClientInputs & polskie.Wy_AuthenticationExtensionsClientInputs);
  readonly parametryPoświadczeńKluczaPublicznego: (PublicKeyCredentialParameters & polskie.Wy_PublicKeyCredentialParameters)[];
  readonly stronaUfająca: (PublicKeyCredentialRpEntity & polskie.Wy_PublicKeyCredentialRpEntity);
  readonly limitCzasu?: PublicKeyCredentialCreationOptions['timeout'];
  readonly czasUżytkownika: (PublicKeyCredentialUserEntity & polskie.Wy_PublicKeyCredentialUserEntity);
}
interface We_PublicKeyCredentialRequestOptions {
  dozwolonePoświadczenia?: (PublicKeyCredentialDescriptor | polskie.We_PublicKeyCredentialDescriptor)[];
  wyzwanie: PublicKeyCredentialRequestOptions['challenge'];
  rozszerzenia?: (AuthenticationExtensionsClientInputs | polskie.We_AuthenticationExtensionsClientInputs);
  idStronyUfającej?: PublicKeyCredentialRequestOptions['rpId'];
  limitCzasu?: PublicKeyCredentialRequestOptions['timeout'];
  weryfikacjaUżytkownika?: PublicKeyCredentialRequestOptions['userVerification'];
}
interface Wy_PublicKeyCredentialRequestOptions {
  readonly dozwolonePoświadczenia?: (PublicKeyCredentialDescriptor & polskie.Wy_PublicKeyCredentialDescriptor)[];
  readonly wyzwanie: PublicKeyCredentialRequestOptions['challenge'];
  readonly rozszerzenia?: (AuthenticationExtensionsClientInputs & polskie.Wy_AuthenticationExtensionsClientInputs);
  readonly idStronyUfającej?: PublicKeyCredentialRequestOptions['rpId'];
  readonly limitCzasu?: PublicKeyCredentialRequestOptions['timeout'];
  readonly weryfikacjaUżytkownika?: PublicKeyCredentialRequestOptions['userVerification'];
}
interface We_RTCDTMFToneChangeEventInit {
  ton?: RTCDTMFToneChangeEventInit['tone'];
  propagujeSięWGórę?: RTCDTMFToneChangeEventInit['bubbles'];
  możnaAnulować?: RTCDTMFToneChangeEventInit['cancelable'];
  przekraczaGraniceCienia?: RTCDTMFToneChangeEventInit['composed'];
}
interface We_RTCDataChannelEventInit {
  kanał: RTCDataChannelEventInit['channel'];
  propagujeSięWGórę?: RTCDataChannelEventInit['bubbles'];
  możnaAnulować?: RTCDataChannelEventInit['cancelable'];
  przekraczaGraniceCienia?: RTCDataChannelEventInit['composed'];
}
interface We_RTCErrorInit {
  szczegółBłędu: RTCErrorInit['errorDetail'];
  kodStatusuŻądaniaHttp?: RTCErrorInit['httpRequestStatusCode'];
  odebranyAlert?: RTCErrorInit['receivedAlert'];
  kodPrzyczynySCTP?: RTCErrorInit['sctpCauseCode'];
  numerLiniiSDP?: RTCErrorInit['sdpLineNumber'];
  wysłanyAlert?: RTCErrorInit['sentAlert'];
}
interface We_RTCErrorEventInit {
  błąd: RTCErrorEventInit['error'];
  propagujeSięWGórę?: RTCErrorEventInit['bubbles'];
  możnaAnulować?: RTCErrorEventInit['cancelable'];
  przekraczaGraniceCienia?: RTCErrorEventInit['composed'];
}
interface We_RTCLocalIceCandidateInit {
  kandydat?: RTCLocalIceCandidateInit['candidate'];
  indeksLiniiMediówSDP?: RTCLocalIceCandidateInit['sdpMLineIndex'];
  identyfikatorMediówSDP?: RTCLocalIceCandidateInit['sdpMid'];
  fragmentNazwyUżytkownika?: RTCLocalIceCandidateInit['usernameFragment'];
}
interface We_RTCPeerConnectionIceErrorEventInit {
  adresSieciowy?: RTCPeerConnectionIceErrorEventInit['address'];
  kodBłędu: RTCPeerConnectionIceErrorEventInit['errorCode'];
  tekstBłędu?: RTCPeerConnectionIceErrorEventInit['errorText'];
  port?: RTCPeerConnectionIceErrorEventInit['port'];
  adres?: RTCPeerConnectionIceErrorEventInit['url'];
  propagujeSięWGórę?: RTCPeerConnectionIceErrorEventInit['bubbles'];
  możnaAnulować?: RTCPeerConnectionIceErrorEventInit['cancelable'];
  przekraczaGraniceCienia?: RTCPeerConnectionIceErrorEventInit['composed'];
}
interface We_RTCPeerConnectionIceEventInit {
  kandydat?: RTCPeerConnectionIceEventInit['candidate'];
  propagujeSięWGórę?: RTCPeerConnectionIceEventInit['bubbles'];
  możnaAnulować?: RTCPeerConnectionIceEventInit['cancelable'];
  przekraczaGraniceCienia?: RTCPeerConnectionIceEventInit['composed'];
}
interface Wy_RTCRtpCapabilities {
  readonly kodeki: (RTCRtpCodec & polskie.Wy_RTCRtpCodec)[];
  readonly rozszerzeniaNagłówków: RTCRtpHeaderExtensionCapability[];
}
interface We_RTCTrackEventInit {
  odbiornik: RTCTrackEventInit['receiver'];
  strumienie?: RTCTrackEventInit['streams'];
  ścieżkaMediów: RTCTrackEventInit['track'];
  nadajnikOdbiornik: RTCTrackEventInit['transceiver'];
  propagujeSięWGórę?: RTCTrackEventInit['bubbles'];
  możnaAnulować?: RTCTrackEventInit['cancelable'];
  przekraczaGraniceCienia?: RTCTrackEventInit['composed'];
}
interface We_UnderlyingByteSource {
  rozmiarAutomatycznieAlokowanegoFragmentu?: UnderlyingByteSource['autoAllocateChunkSize'];
  anuluj?: UnderlyingByteSource['cancel'];
  dociągnij?: UnderlyingByteSource['pull'];
  rozpocznij?: UnderlyingByteSource['start'];
  typ: UnderlyingByteSource['type'];
}
interface We_UnderlyingDefaultSource<R = any> {
  anuluj?: UnderlyingDefaultSource<R>['cancel'];
  dociągnij?: UnderlyingDefaultSource<R>['pull'];
  rozpocznij?: UnderlyingDefaultSource<R>['start'];
  typ?: UnderlyingDefaultSource<R>['type'];
}
interface We_UnderlyingSource<R = any> {
  rozmiarAutomatycznieAlokowanegoFragmentu?: UnderlyingSource<R>['autoAllocateChunkSize'];
  anuluj?: UnderlyingSource<R>['cancel'];
  dociągnij?: UnderlyingSource<R>['pull'];
  rozpocznij?: UnderlyingSource<R>['start'];
  typ?: UnderlyingSource<R>['type'];
}
interface We_ReportingObserverOptions {
  zbuforowane?: ReportingObserverOptions['buffered'];
  typy?: ReportingObserverOptions['types'];
}
interface We_ResponseInit {
  nagłówki?: ResponseInit['headers'];
  status?: ResponseInit['status'];
  tekstStatusu?: ResponseInit['statusText'];
}
interface We_SecurityPolicyViolationEventInit {
  zablokowanyURI?: SecurityPolicyViolationEventInit['blockedURI'];
  numerKolumny?: SecurityPolicyViolationEventInit['columnNumber'];
  sposóbEgzekwowania?: SecurityPolicyViolationEventInit['disposition'];
  uriDokumentu?: SecurityPolicyViolationEventInit['documentURI'];
  obowiązującaDyrektywa?: SecurityPolicyViolationEventInit['effectiveDirective'];
  numerWiersza?: SecurityPolicyViolationEventInit['lineNumber'];
  oryginalnaPolityka?: SecurityPolicyViolationEventInit['originalPolicy'];
  stronaOdsyłająca?: SecurityPolicyViolationEventInit['referrer'];
  próbka?: SecurityPolicyViolationEventInit['sample'];
  plikŹródłowy?: SecurityPolicyViolationEventInit['sourceFile'];
  kodStatusu?: SecurityPolicyViolationEventInit['statusCode'];
  naruszonaDyrektywa?: SecurityPolicyViolationEventInit['violatedDirective'];
  propagujeSięWGórę?: SecurityPolicyViolationEventInit['bubbles'];
  możnaAnulować?: SecurityPolicyViolationEventInit['cancelable'];
  przekraczaGraniceCienia?: SecurityPolicyViolationEventInit['composed'];
}
interface We_WorkerOptions {
  daneUwierzytelniające?: WorkerOptions['credentials'];
  nazwa?: WorkerOptions['name'];
  typ?: WorkerOptions['type'];
}
interface We_SpeechSynthesisErrorEventInit {
  błąd: SpeechSynthesisErrorEventInit['error'];
  indeksZnaku?: SpeechSynthesisErrorEventInit['charIndex'];
  długośćWZnakach?: SpeechSynthesisErrorEventInit['charLength'];
  upłyniętyCzas?: SpeechSynthesisErrorEventInit['elapsedTime'];
  nazwa?: SpeechSynthesisErrorEventInit['name'];
  wypowiedź: SpeechSynthesisErrorEventInit['utterance'];
  propagujeSięWGórę?: SpeechSynthesisErrorEventInit['bubbles'];
  możnaAnulować?: SpeechSynthesisErrorEventInit['cancelable'];
  przekraczaGraniceCienia?: SpeechSynthesisErrorEventInit['composed'];
}
interface We_SpeechSynthesisEventInit {
  indeksZnaku?: SpeechSynthesisEventInit['charIndex'];
  długośćWZnakach?: SpeechSynthesisEventInit['charLength'];
  upłyniętyCzas?: SpeechSynthesisEventInit['elapsedTime'];
  nazwa?: SpeechSynthesisEventInit['name'];
  wypowiedź: SpeechSynthesisEventInit['utterance'];
  propagujeSięWGórę?: SpeechSynthesisEventInit['bubbles'];
  możnaAnulować?: SpeechSynthesisEventInit['cancelable'];
  przekraczaGraniceCienia?: SpeechSynthesisEventInit['composed'];
}
interface We_StaticRangeInit {
  kontenerKońcowy: StaticRangeInit['endContainer'];
  przesunięcieKońca: StaticRangeInit['endOffset'];
  kontenerPoczątkowy: StaticRangeInit['startContainer'];
  przesunięciePoczątku: StaticRangeInit['startOffset'];
}
interface We_StereoPannerOptions {
  panorama?: StereoPannerOptions['pan'];
  liczbaKanałów?: StereoPannerOptions['channelCount'];
  trybLiczbyKanałów?: StereoPannerOptions['channelCountMode'];
  interpretacjaKanałów?: StereoPannerOptions['channelInterpretation'];
}
interface We_StorageEventInit {
  klucz?: StorageEventInit['key'];
  nowaWartość?: StorageEventInit['newValue'];
  staraWartość?: StorageEventInit['oldValue'];
  obszarPamięci?: StorageEventInit['storageArea'];
  adres?: StorageEventInit['url'];
  propagujeSięWGórę?: StorageEventInit['bubbles'];
  możnaAnulować?: StorageEventInit['cancelable'];
  przekraczaGraniceCienia?: StorageEventInit['composed'];
}
interface We_SubmitEventInit {
  przyciskWysyłający?: SubmitEventInit['submitter'];
  propagujeSięWGórę?: SubmitEventInit['bubbles'];
  możnaAnulować?: SubmitEventInit['cancelable'];
  przekraczaGraniceCienia?: SubmitEventInit['composed'];
}
interface We_TextDecoderOptions {
  krytyczny?: TextDecoderOptions['fatal'];
  ignorujBOM?: TextDecoderOptions['ignoreBOM'];
}
interface We_ToggleEventInit {
  nowyStan?: ToggleEventInit['newState'];
  staryStan?: ToggleEventInit['oldState'];
  propagujeSięWGórę?: ToggleEventInit['bubbles'];
  możnaAnulować?: ToggleEventInit['cancelable'];
  przekraczaGraniceCienia?: ToggleEventInit['composed'];
}
interface We_TouchInit {
  kątWzniesienia?: TouchInit['altitudeAngle'];
  kątAzymutu?: TouchInit['azimuthAngle'];
  pozycjaX?: TouchInit['clientX'];
  pozycjaY?: TouchInit['clientY'];
  siła?: TouchInit['force'];
  identyfikator: TouchInit['identifier'];
  pozycjaNaStronieX?: TouchInit['pageX'];
  pozycjaNaStronieY?: TouchInit['pageY'];
  promieńX?: TouchInit['radiusX'];
  promieńY?: TouchInit['radiusY'];
  kątObrotu?: TouchInit['rotationAngle'];
  pozycjaNaEkranieX?: TouchInit['screenX'];
  pozycjaNaEkranieY?: TouchInit['screenY'];
  cel: TouchInit['target'];
  rodzajDotyku?: TouchInit['touchType'];
}
interface We_TouchEventInit {
  zmienioneDotknięcia?: TouchEventInit['changedTouches'];
  dotknięciaCelu?: TouchEventInit['targetTouches'];
  dotknięcia?: TouchEventInit['touches'];
  zAlt?: TouchEventInit['altKey'];
  zCtrl?: TouchEventInit['ctrlKey'];
  zMeta?: TouchEventInit['metaKey'];
  modyfikatorAltGraph?: TouchEventInit['modifierAltGraph'];
  modyfikatorCapsLock?: TouchEventInit['modifierCapsLock'];
  modyfikatorFn?: TouchEventInit['modifierFn'];
  modyfikatorFnLock?: TouchEventInit['modifierFnLock'];
  modyfikatorHyper?: TouchEventInit['modifierHyper'];
  modyfikatorNumLock?: TouchEventInit['modifierNumLock'];
  modyfikatorScrollLock?: TouchEventInit['modifierScrollLock'];
  modyfikatorSuper?: TouchEventInit['modifierSuper'];
  modyfikatorSymbol?: TouchEventInit['modifierSymbol'];
  modyfikatorSymbolLock?: TouchEventInit['modifierSymbolLock'];
  zShift?: TouchEventInit['shiftKey'];
  szczegół?: TouchEventInit['detail'];
  widok?: TouchEventInit['view'];
  któryKlawisz?: TouchEventInit['which'];
  propagujeSięWGórę?: TouchEventInit['bubbles'];
  możnaAnulować?: TouchEventInit['cancelable'];
  przekraczaGraniceCienia?: TouchEventInit['composed'];
}
interface We_TrackEventInit {
  ścieżkaMediów?: TrackEventInit['track'];
  propagujeSięWGórę?: TrackEventInit['bubbles'];
  możnaAnulować?: TrackEventInit['cancelable'];
  przekraczaGraniceCienia?: TrackEventInit['composed'];
}
interface We_Transformer<I = any, O = any> {
  opróżnij?: Transformer<I, O>['flush'];
  typCzytelnejStrony?: Transformer<I, O>['readableType'];
  rozpocznij?: Transformer<I, O>['start'];
  przekształć?: Transformer<I, O>['transform'];
  typZapisywalnejStrony?: Transformer<I, O>['writableType'];
}
interface We_TransitionEventInit {
  upłyniętyCzas?: TransitionEventInit['elapsedTime'];
  nazwaWłaściwości?: TransitionEventInit['propertyName'];
  pseudoelement?: TransitionEventInit['pseudoElement'];
  propagujeSięWGórę?: TransitionEventInit['bubbles'];
  możnaAnulować?: TransitionEventInit['cancelable'];
  przekraczaGraniceCienia?: TransitionEventInit['composed'];
}
interface We_UIEventInit {
  szczegół?: UIEventInit['detail'];
  widok?: UIEventInit['view'];
  któryKlawisz?: UIEventInit['which'];
  propagujeSięWGórę?: UIEventInit['bubbles'];
  możnaAnulować?: UIEventInit['cancelable'];
  przekraczaGraniceCienia?: UIEventInit['composed'];
}
interface We_VideoDecoderInit {
  błąd: VideoDecoderInit['error'];
  wynikWyjściowy: VideoDecoderInit['output'];
}
interface Wy_VideoDecoderSupport {
  readonly konfiguracja?: (VideoDecoderConfig & polskie.Wy_VideoDecoderConfig);
  readonly czyObsługiwane?: VideoDecoderSupport['supported'];
}
interface We_VideoEncoderInit {
  błąd: VideoEncoderInit['error'];
  wynikWyjściowy: EncodedVideoChunkOutputCallback;
}
interface Wy_VideoEncoderSupport {
  readonly konfiguracja?: (VideoEncoderConfig & polskie.Wy_VideoEncoderConfig);
  readonly czyObsługiwane?: VideoEncoderSupport['supported'];
}
interface We_VideoFrameInit {
  alfa?: VideoFrameInit['alpha'];
  wysokośćWyświetlania?: VideoFrameInit['displayHeight'];
  szerokośćWyświetlania?: VideoFrameInit['displayWidth'];
  czasTrwania?: VideoFrameInit['duration'];
  sygnaturaCzasowa?: VideoFrameInit['timestamp'];
  widocznyProstokąt?: (DOMRectInit | polskie.We_DOMRectInit);
}
interface We_VideoFrameBufferInit {
  zakodowanaWysokość: VideoFrameBufferInit['codedHeight'];
  zakodowanaSzerokość: VideoFrameBufferInit['codedWidth'];
  przestrzeńKolorów?: (VideoColorSpaceInit | polskie.We_VideoColorSpaceInit);
  wysokośćWyświetlania?: VideoFrameBufferInit['displayHeight'];
  szerokośćWyświetlania?: VideoFrameBufferInit['displayWidth'];
  czasTrwania?: VideoFrameBufferInit['duration'];
  format: VideoFrameBufferInit['format'];
  układ?: (PlaneLayout | polskie.We_PlaneLayout)[];
  sygnaturaCzasowa: VideoFrameBufferInit['timestamp'];
  widocznyProstokąt?: (DOMRectInit | polskie.We_DOMRectInit);
}
interface We_WaveShaperOptions {
  krzywa?: WaveShaperOptions['curve'];
  nadpróbkowanie?: WaveShaperOptions['oversample'];
  liczbaKanałów?: WaveShaperOptions['channelCount'];
  trybLiczbyKanałów?: WaveShaperOptions['channelCountMode'];
  interpretacjaKanałów?: WaveShaperOptions['channelInterpretation'];
}
interface We_WebGLContextEventInit {
  komunikatStatusu?: WebGLContextEventInit['statusMessage'];
  propagujeSięWGórę?: WebGLContextEventInit['bubbles'];
  możnaAnulować?: WebGLContextEventInit['cancelable'];
  przekraczaGraniceCienia?: WebGLContextEventInit['composed'];
}
interface We_WebTransportOptions {
  pozwólNaWspółdzielenie?: WebTransportOptions['allowPooling'];
  kontrolaPrzeciążenia?: WebTransportOptions['congestionControl'];
  wymagajZawodnego?: WebTransportOptions['requireUnreliable'];
  skrótyCertyfikatówSerwera?: (WebTransportHash | polskie.We_WebTransportHash)[];
}
interface We_WebTransportErrorOptions {
  źródło?: WebTransportErrorOptions['source'];
  kodBłęduStrumienia?: WebTransportErrorOptions['streamErrorCode'];
}
interface We_WheelEventInit {
  trybDelty?: WheelEventInit['deltaMode'];
  deltaX?: WheelEventInit['deltaX'];
  deltaY?: WheelEventInit['deltaY'];
  deltaZ?: WheelEventInit['deltaZ'];
  przycisk?: WheelEventInit['button'];
  przyciski?: WheelEventInit['buttons'];
  pozycjaX?: WheelEventInit['clientX'];
  pozycjaY?: WheelEventInit['clientY'];
  ruchX?: WheelEventInit['movementX'];
  ruchY?: WheelEventInit['movementY'];
  powiązanyCel?: WheelEventInit['relatedTarget'];
  pozycjaNaEkranieX?: WheelEventInit['screenX'];
  pozycjaNaEkranieY?: WheelEventInit['screenY'];
  zAlt?: WheelEventInit['altKey'];
  zCtrl?: WheelEventInit['ctrlKey'];
  zMeta?: WheelEventInit['metaKey'];
  modyfikatorAltGraph?: WheelEventInit['modifierAltGraph'];
  modyfikatorCapsLock?: WheelEventInit['modifierCapsLock'];
  modyfikatorFn?: WheelEventInit['modifierFn'];
  modyfikatorFnLock?: WheelEventInit['modifierFnLock'];
  modyfikatorHyper?: WheelEventInit['modifierHyper'];
  modyfikatorNumLock?: WheelEventInit['modifierNumLock'];
  modyfikatorScrollLock?: WheelEventInit['modifierScrollLock'];
  modyfikatorSuper?: WheelEventInit['modifierSuper'];
  modyfikatorSymbol?: WheelEventInit['modifierSymbol'];
  modyfikatorSymbolLock?: WheelEventInit['modifierSymbolLock'];
  zShift?: WheelEventInit['shiftKey'];
  szczegół?: WheelEventInit['detail'];
  widok?: WheelEventInit['view'];
  któryKlawisz?: WheelEventInit['which'];
  propagujeSięWGórę?: WheelEventInit['bubbles'];
  możnaAnulować?: WheelEventInit['cancelable'];
  przekraczaGraniceCienia?: WheelEventInit['composed'];
}
interface We_UnderlyingSink<W = any> {
  przerwij?: UnderlyingSink<W>['abort'];
  zamknij?: UnderlyingSink<W>['close'];
  rozpocznij?: UnderlyingSink<W>['start'];
  typ?: UnderlyingSink<W>['type'];
  zapisz?: UnderlyingSink<W>['write'];
}
interface We_PropertyDefinition {
  dziedziczy: PropertyDefinition['inherits'];
  wartośćPoczątkowa?: PropertyDefinition['initialValue'];
  nazwa: PropertyDefinition['name'];
  składnia?: PropertyDefinition['syntax'];
}
interface We_WebAssembly_GlobalDescriptor<T extends WebAssembly.ValueType = WebAssembly.ValueType> {
  zmienna?: WebAssembly.GlobalDescriptor<T>['mutable'];
  wartość: WebAssembly.GlobalDescriptor<T>['value'];
}
interface We_WebAssembly_MemoryDescriptor {
  początkowy: WebAssembly.MemoryDescriptor['initial'];
  maksimum?: WebAssembly.MemoryDescriptor['maximum'];
  współdzielona?: WebAssembly.MemoryDescriptor['shared'];
}
interface Wy_WebAssembly_ModuleExportDescriptor {
  readonly rodzaj: WebAssembly.ModuleExportDescriptor['kind'];
  readonly nazwa: WebAssembly.ModuleExportDescriptor['name'];
}
interface Wy_WebAssembly_ModuleImportDescriptor {
  readonly rodzaj: WebAssembly.ModuleImportDescriptor['kind'];
  readonly moduł: WebAssembly.ModuleImportDescriptor['module'];
  readonly nazwa: WebAssembly.ModuleImportDescriptor['name'];
}
interface We_WebAssembly_TableDescriptor {
  element: WebAssembly.TableDescriptor['element'];
  początkowy: WebAssembly.TableDescriptor['initial'];
  maksimum?: WebAssembly.TableDescriptor['maximum'];
}
interface Wy_WebAssembly_WebAssemblyInstantiatedSource {
  readonly instancja: WebAssembly.WebAssemblyInstantiatedSource['instance'];
  readonly moduł: WebAssembly.WebAssemblyInstantiatedSource['module'];
}
interface We_AddEventListenerOptions {
  raz?: AddEventListenerOptions['once'];
  pasywny?: AddEventListenerOptions['passive'];
  sygnał?: AddEventListenerOptions['signal'];
  przechwytywanie?: AddEventListenerOptions['capture'];
}
interface We_EventListenerOptions {
  przechwytywanie?: EventListenerOptions['capture'];
}
interface Wy_RTCStats {
  readonly sygnaturaCzasowa: RTCStats['timestamp'];
  readonly typ: RTCStats['type'];
}
interface Wy_RTCIceCandidatePairStats {
  readonly dostępnaPrzepływnośćPrzychodząca?: RTCIceCandidatePairStats['availableIncomingBitrate'];
  readonly dostępnaPrzepływnośćWychodząca?: RTCIceCandidatePairStats['availableOutgoingBitrate'];
  readonly bajtyOdrzuconePrzyWysyłaniu?: RTCIceCandidatePairStats['bytesDiscardedOnSend'];
  readonly odebraneBajty?: RTCIceCandidatePairStats['bytesReceived'];
  readonly wysłaneBajty?: RTCIceCandidatePairStats['bytesSent'];
  readonly wysłaneŻądaniaZgody?: RTCIceCandidatePairStats['consentRequestsSent'];
  readonly bieżącyCzasObiegu?: RTCIceCandidatePairStats['currentRoundTripTime'];
  readonly czasOdebraniaOstatniegoPakietu?: RTCIceCandidatePairStats['lastPacketReceivedTimestamp'];
  readonly czasWysłaniaOstatniegoPakietu?: RTCIceCandidatePairStats['lastPacketSentTimestamp'];
  readonly idLokalnegoKandydata: RTCIceCandidatePairStats['localCandidateId'];
  readonly nominowany?: RTCIceCandidatePairStats['nominated'];
  readonly pakietyOdrzuconePrzyWysyłaniu?: RTCIceCandidatePairStats['packetsDiscardedOnSend'];
  readonly odebranePakiety?: RTCIceCandidatePairStats['packetsReceived'];
  readonly wysłanePakiety?: RTCIceCandidatePairStats['packetsSent'];
  readonly idZdalnegoKandydata: RTCIceCandidatePairStats['remoteCandidateId'];
  readonly odebraneŻądania?: RTCIceCandidatePairStats['requestsReceived'];
  readonly wysłaneŻądania?: RTCIceCandidatePairStats['requestsSent'];
  readonly odebraneOdpowiedzi?: RTCIceCandidatePairStats['responsesReceived'];
  readonly wysłaneOdpowiedzi?: RTCIceCandidatePairStats['responsesSent'];
  readonly stan: RTCIceCandidatePairStats['state'];
  readonly całkowityCzasObiegu?: RTCIceCandidatePairStats['totalRoundTripTime'];
  readonly idTransportu: RTCIceCandidatePairStats['transportId'];
  readonly sygnaturaCzasowa: RTCIceCandidatePairStats['timestamp'];
  readonly typ: RTCIceCandidatePairStats['type'];
}
interface Wy_RTCInboundRtpStreamStats {
  readonly poziomDźwięku?: RTCInboundRtpStreamStats['audioLevel'];
  readonly odebraneBajty?: RTCInboundRtpStreamStats['bytesReceived'];
  readonly zamaskowanePróbki?: RTCInboundRtpStreamStats['concealedSamples'];
  readonly zdarzeniaMaskowania?: RTCInboundRtpStreamStats['concealmentEvents'];
  readonly implementacjaDekodera?: RTCInboundRtpStreamStats['decoderImplementation'];
  readonly szacowanyZnacznikCzasuOdtworzenia?: RTCInboundRtpStreamStats['estimatedPlayoutTimestamp'];
  readonly odebraneBajtyFEC?: RTCInboundRtpStreamStats['fecBytesReceived'];
  readonly odrzuconePakietyFEC?: RTCInboundRtpStreamStats['fecPacketsDiscarded'];
  readonly odebranePakietyFEC?: RTCInboundRtpStreamStats['fecPacketsReceived'];
  readonly ssrcFEC?: RTCInboundRtpStreamStats['fecSsrc'];
  readonly liczbaŻądańFIR?: RTCInboundRtpStreamStats['firCount'];
  readonly wysokośćKlatki?: RTCInboundRtpStreamStats['frameHeight'];
  readonly szerokośćKlatki?: RTCInboundRtpStreamStats['frameWidth'];
  readonly klatkiZłożoneZWieluPakietów?: RTCInboundRtpStreamStats['framesAssembledFromMultiplePackets'];
  readonly zdekodowaneKlatki?: RTCInboundRtpStreamStats['framesDecoded'];
  readonly porzuconeKlatki?: RTCInboundRtpStreamStats['framesDropped'];
  readonly klatkiNaSekundę?: RTCInboundRtpStreamStats['framesPerSecond'];
  readonly odebraneKlatki?: RTCInboundRtpStreamStats['framesReceived'];
  readonly wyrenderowaneKlatki?: RTCInboundRtpStreamStats['framesRendered'];
  readonly liczbaZamrożeń?: RTCInboundRtpStreamStats['freezeCount'];
  readonly odebraneBajtyNagłówków?: RTCInboundRtpStreamStats['headerBytesReceived'];
  readonly próbkiWstawioneDlaSpowolnienia?: RTCInboundRtpStreamStats['insertedSamplesForDeceleration'];
  readonly opóźnienieBuforaFluktuacji?: RTCInboundRtpStreamStats['jitterBufferDelay'];
  readonly liczbaWyemitowanychZBuforaFluktuacji?: RTCInboundRtpStreamStats['jitterBufferEmittedCount'];
  readonly minimalneOpóźnienieBuforaFluktuacji?: RTCInboundRtpStreamStats['jitterBufferMinimumDelay'];
  readonly docelowyCzasOpóźnieniaBuforaFluktuacji?: RTCInboundRtpStreamStats['jitterBufferTargetDelay'];
  readonly zdekodowaneKlatkiKluczowe?: RTCInboundRtpStreamStats['keyFramesDecoded'];
  readonly czasOdebraniaOstatniegoPakietu?: RTCInboundRtpStreamStats['lastPacketReceivedTimestamp'];
  readonly identyfikatorŚcieżkiSDP?: RTCInboundRtpStreamStats['mid'];
  readonly liczbaNACK?: RTCInboundRtpStreamStats['nackCount'];
  readonly odrzuconePakiety?: RTCInboundRtpStreamStats['packetsDiscarded'];
  readonly liczbaWstrzymań?: RTCInboundRtpStreamStats['pauseCount'];
  readonly idOdtwarzania?: RTCInboundRtpStreamStats['playoutId'];
  readonly liczbaPLI?: RTCInboundRtpStreamStats['pliCount'];
  readonly sumaQP?: RTCInboundRtpStreamStats['qpSum'];
  readonly zdalneId?: RTCInboundRtpStreamStats['remoteId'];
  readonly próbkiUsunięteDlaPrzyspieszenia?: RTCInboundRtpStreamStats['removedSamplesForAcceleration'];
  readonly odebraneBajtyRetransmisji?: RTCInboundRtpStreamStats['retransmittedBytesReceived'];
  readonly odebranePakietyRetransmisji?: RTCInboundRtpStreamStats['retransmittedPacketsReceived'];
  readonly ssrcRetransmisji?: RTCInboundRtpStreamStats['rtxSsrc'];
  readonly cicheZamaskowanePróbki?: RTCInboundRtpStreamStats['silentConcealedSamples'];
  readonly całkowityCzasSkładania?: RTCInboundRtpStreamStats['totalAssemblyTime'];
  readonly całkowitaEnergiaDźwięku?: RTCInboundRtpStreamStats['totalAudioEnergy'];
  readonly całkowityCzasDekodowania?: RTCInboundRtpStreamStats['totalDecodeTime'];
  readonly całkowityCzasZamrożeń?: RTCInboundRtpStreamStats['totalFreezesDuration'];
  readonly całkowiteOpóźnienieMiędzyKlatkami?: RTCInboundRtpStreamStats['totalInterFrameDelay'];
  readonly całkowityCzasWstrzymań?: RTCInboundRtpStreamStats['totalPausesDuration'];
  readonly całkowiteOpóźnieniePrzetwarzania?: RTCInboundRtpStreamStats['totalProcessingDelay'];
  readonly całkowityCzasTrwaniaPróbek?: RTCInboundRtpStreamStats['totalSamplesDuration'];
  readonly wszystkieOdebranePróbki?: RTCInboundRtpStreamStats['totalSamplesReceived'];
  readonly sumaKwadratówOpóźnieńMiędzyKlatkami?: RTCInboundRtpStreamStats['totalSquaredInterFrameDelay'];
  readonly identyfikatorŚcieżki: RTCInboundRtpStreamStats['trackIdentifier'];
  readonly fluktuacjaOpóźnień?: RTCInboundRtpStreamStats['jitter'];
  readonly utraconePakiety?: RTCInboundRtpStreamStats['packetsLost'];
  readonly odebranePakiety?: RTCInboundRtpStreamStats['packetsReceived'];
  readonly identyfikatorKodeka?: RTCInboundRtpStreamStats['codecId'];
  readonly rodzaj: RTCInboundRtpStreamStats['kind'];
  readonly idTransportu?: RTCInboundRtpStreamStats['transportId'];
  readonly sygnaturaCzasowa: RTCInboundRtpStreamStats['timestamp'];
  readonly typ: RTCInboundRtpStreamStats['type'];
}
interface Wy_RTCOutboundRtpStreamStats {
  readonly aktywny?: RTCOutboundRtpStreamStats['active'];
  readonly liczbaŻądańFIR?: RTCOutboundRtpStreamStats['firCount'];
  readonly wysokośćKlatki?: RTCOutboundRtpStreamStats['frameHeight'];
  readonly szerokośćKlatki?: RTCOutboundRtpStreamStats['frameWidth'];
  readonly zakodowaneKlatki?: RTCOutboundRtpStreamStats['framesEncoded'];
  readonly klatkiNaSekundę?: RTCOutboundRtpStreamStats['framesPerSecond'];
  readonly wysłaneKlatki?: RTCOutboundRtpStreamStats['framesSent'];
  readonly wysłaneBajtyNagłówków?: RTCOutboundRtpStreamStats['headerBytesSent'];
  readonly wysłaneOgromneKlatki?: RTCOutboundRtpStreamStats['hugeFramesSent'];
  readonly zakodowaneKlatkiKluczowe?: RTCOutboundRtpStreamStats['keyFramesEncoded'];
  readonly idŹródłaMediów?: RTCOutboundRtpStreamStats['mediaSourceId'];
  readonly identyfikatorŚcieżkiSDP?: RTCOutboundRtpStreamStats['mid'];
  readonly liczbaNACK?: RTCOutboundRtpStreamStats['nackCount'];
  readonly liczbaPLI?: RTCOutboundRtpStreamStats['pliCount'];
  readonly sumaQP?: RTCOutboundRtpStreamStats['qpSum'];
  readonly czasyOgraniczeniaJakości?: RTCOutboundRtpStreamStats['qualityLimitationDurations'];
  readonly powódOgraniczeniaJakości?: RTCOutboundRtpStreamStats['qualityLimitationReason'];
  readonly zmianyRozdzielczościZOgraniczeniaJakości?: RTCOutboundRtpStreamStats['qualityLimitationResolutionChanges'];
  readonly zdalneId?: RTCOutboundRtpStreamStats['remoteId'];
  readonly wysłaneBajtyRetransmisji?: RTCOutboundRtpStreamStats['retransmittedBytesSent'];
  readonly wysłanePakietyRetransmisji?: RTCOutboundRtpStreamStats['retransmittedPacketsSent'];
  readonly ssrcRetransmisji?: RTCOutboundRtpStreamStats['rtxSsrc'];
  readonly trybSkalowalności?: RTCOutboundRtpStreamStats['scalabilityMode'];
  readonly docelowaPrzepływność?: RTCOutboundRtpStreamStats['targetBitrate'];
  readonly całkowityCzasKodowania?: RTCOutboundRtpStreamStats['totalEncodeTime'];
  readonly docelowaLiczbaZakodowanychBajtów?: RTCOutboundRtpStreamStats['totalEncodedBytesTarget'];
  readonly całkowiteOpóźnienieWysyłaniaPakietów?: RTCOutboundRtpStreamStats['totalPacketSendDelay'];
  readonly wysłaneBajty?: RTCOutboundRtpStreamStats['bytesSent'];
  readonly wysłanePakiety?: RTCOutboundRtpStreamStats['packetsSent'];
  readonly identyfikatorKodeka?: RTCOutboundRtpStreamStats['codecId'];
  readonly rodzaj: RTCOutboundRtpStreamStats['kind'];
  readonly idTransportu?: RTCOutboundRtpStreamStats['transportId'];
  readonly sygnaturaCzasowa: RTCOutboundRtpStreamStats['timestamp'];
  readonly typ: RTCOutboundRtpStreamStats['type'];
}
interface Wy_RTCReceivedRtpStreamStats {
  readonly fluktuacjaOpóźnień?: RTCReceivedRtpStreamStats['jitter'];
  readonly utraconePakiety?: RTCReceivedRtpStreamStats['packetsLost'];
  readonly odebranePakiety?: RTCReceivedRtpStreamStats['packetsReceived'];
  readonly identyfikatorKodeka?: RTCReceivedRtpStreamStats['codecId'];
  readonly rodzaj: RTCReceivedRtpStreamStats['kind'];
  readonly idTransportu?: RTCReceivedRtpStreamStats['transportId'];
  readonly sygnaturaCzasowa: RTCReceivedRtpStreamStats['timestamp'];
  readonly typ: RTCReceivedRtpStreamStats['type'];
}
interface Wy_RTCRtpStreamStats {
  readonly identyfikatorKodeka?: RTCRtpStreamStats['codecId'];
  readonly rodzaj: RTCRtpStreamStats['kind'];
  readonly idTransportu?: RTCRtpStreamStats['transportId'];
  readonly sygnaturaCzasowa: RTCRtpStreamStats['timestamp'];
  readonly typ: RTCRtpStreamStats['type'];
}
interface Wy_RTCSentRtpStreamStats {
  readonly wysłaneBajty?: RTCSentRtpStreamStats['bytesSent'];
  readonly wysłanePakiety?: RTCSentRtpStreamStats['packetsSent'];
  readonly identyfikatorKodeka?: RTCSentRtpStreamStats['codecId'];
  readonly rodzaj: RTCSentRtpStreamStats['kind'];
  readonly idTransportu?: RTCSentRtpStreamStats['transportId'];
  readonly sygnaturaCzasowa: RTCSentRtpStreamStats['timestamp'];
  readonly typ: RTCSentRtpStreamStats['type'];
}
interface Wy_RTCTransportStats {
  readonly odebraneBajty?: RTCTransportStats['bytesReceived'];
  readonly wysłaneBajty?: RTCTransportStats['bytesSent'];
  readonly szyfrDtls?: RTCTransportStats['dtlsCipher'];
  readonly rolaDtls?: RTCTransportStats['dtlsRole'];
  readonly stanDtls: RTCTransportStats['dtlsState'];
  readonly lokalnyFragmentNazwyUżytkownikaICE?: RTCTransportStats['iceLocalUsernameFragment'];
  readonly rolaICE?: RTCTransportStats['iceRole'];
  readonly stanICE?: RTCTransportStats['iceState'];
  readonly idLokalnegoCertyfikatu?: RTCTransportStats['localCertificateId'];
  readonly odebranePakiety?: RTCTransportStats['packetsReceived'];
  readonly wysłanePakiety?: RTCTransportStats['packetsSent'];
  readonly idZdalnegoCertyfikatu?: RTCTransportStats['remoteCertificateId'];
  readonly zmianyWybranejParyKandydatów?: RTCTransportStats['selectedCandidatePairChanges'];
  readonly idWybranejParyKandydatów?: RTCTransportStats['selectedCandidatePairId'];
  readonly szyfrSRTP?: RTCTransportStats['srtpCipher'];
  readonly wersjaTLS?: RTCTransportStats['tlsVersion'];
  readonly sygnaturaCzasowa: RTCTransportStats['timestamp'];
  readonly typ: RTCTransportStats['type'];
}
interface We_ClientQueryOptions {
  uwzględnijNiekontrolowane?: ClientQueryOptions['includeUncontrolled'];
  typ?: ClientQueryOptions['type'];
}
interface We_OpusEncoderConfig {
  złożoność?: OpusEncoderConfig['complexity'];
  format?: OpusEncoderConfig['format'];
  czasKlatki?: OpusEncoderConfig['frameDuration'];
  procentUtraconychPakietów?: OpusEncoderConfig['packetlossperc'];
  użyjDtx?: OpusEncoderConfig['usedtx'];
  użyjFecWPaśmie?: OpusEncoderConfig['useinbandfec'];
}
interface Wy_OpusEncoderConfig {
  readonly złożoność?: OpusEncoderConfig['complexity'];
  readonly czasKlatki?: OpusEncoderConfig['frameDuration'];
  readonly procentUtraconychPakietów?: OpusEncoderConfig['packetlossperc'];
  readonly użyjDtx?: OpusEncoderConfig['usedtx'];
  readonly użyjFecWPaśmie?: OpusEncoderConfig['useinbandfec'];
}
interface Wy_MediaSettingsRange {
  readonly maksimum?: MediaSettingsRange['max'];
  readonly minimum?: MediaSettingsRange['min'];
  readonly krok?: MediaSettingsRange['step'];
}
interface Wy_DoubleRange {
  readonly maksimum?: DoubleRange['max'];
  readonly minimum?: DoubleRange['min'];
}
interface Wy_ULongRange {
  readonly maksimum?: ULongRange['max'];
  readonly minimum?: ULongRange['min'];
}
interface Wy_LockInfo {
  readonly identyfikatorKlienta?: LockInfo['clientId'];
  readonly tryb?: LockInfo['mode'];
  readonly nazwa?: LockInfo['name'];
}
interface We_MediaCapabilitiesKeySystemConfiguration {
  dźwięk?: (KeySystemTrackConfiguration | polskie.We_KeySystemTrackConfiguration);
  identyfikatorWyróżniający?: MediaCapabilitiesKeySystemConfiguration['distinctiveIdentifier'];
  typDanychInicjalizacji?: MediaCapabilitiesKeySystemConfiguration['initDataType'];
  systemKluczy: MediaCapabilitiesKeySystemConfiguration['keySystem'];
  trwałyStan?: MediaCapabilitiesKeySystemConfiguration['persistentState'];
  typySesji?: MediaCapabilitiesKeySystemConfiguration['sessionTypes'];
  wideo?: (KeySystemTrackConfiguration | polskie.We_KeySystemTrackConfiguration);
}
interface We_AudioConfiguration {
  przepływność?: AudioConfiguration['bitrate'];
  kanały?: AudioConfiguration['channels'];
  typZawartości: AudioConfiguration['contentType'];
  częstotliwośćPróbek?: AudioConfiguration['samplerate'];
  renderowaniePrzestrzenne?: AudioConfiguration['spatialRendering'];
}
interface We_VideoConfiguration {
  przepływność: VideoConfiguration['bitrate'];
  gamaKolorów?: VideoConfiguration['colorGamut'];
  typZawartości: VideoConfiguration['contentType'];
  liczbaKlatekNaSekundę: VideoConfiguration['framerate'];
  maKanałAlfa?: VideoConfiguration['hasAlphaChannel'];
  typMetadanychHDR?: VideoConfiguration['hdrMetadataType'];
  wysokość: VideoConfiguration['height'];
  trybSkalowalności?: VideoConfiguration['scalabilityMode'];
  funkcjaPrzenoszenia?: VideoConfiguration['transferFunction'];
  szerokość: VideoConfiguration['width'];
}
interface We_MediaKeySystemMediaCapability {
  typZawartości?: MediaKeySystemMediaCapability['contentType'];
  schematSzyfrowania?: MediaKeySystemMediaCapability['encryptionScheme'];
  odporność?: MediaKeySystemMediaCapability['robustness'];
}
interface Wy_MediaKeySystemMediaCapability {
  readonly typZawartości?: MediaKeySystemMediaCapability['contentType'];
  readonly schematSzyfrowania?: MediaKeySystemMediaCapability['encryptionScheme'];
  readonly odporność?: MediaKeySystemMediaCapability['robustness'];
}
interface We_MediaTrackConstraintSet {
  proporcje?: (ConstrainDouble | polskie.We_ConstrainDoubleRange);
  automatycznaRegulacjaWzmocnienia?: (ConstrainBoolean | polskie.We_ConstrainBooleanParameters);
  rozmycieTła?: (ConstrainBoolean | polskie.We_ConstrainBooleanParameters);
  liczbaKanałów?: (ConstrainULong | polskie.We_ConstrainULongRange);
  identyfikatorUrządzenia?: (ConstrainDOMString | polskie.We_ConstrainDOMStringParameters);
  powierzchniaWyświetlania?: (ConstrainDOMString | polskie.We_ConstrainDOMStringParameters);
  usuwanieEcha?: (ConstrainBoolean | polskie.We_ConstrainBooleanParameters);
  trybSkierowaniaKamery?: (ConstrainDOMString | polskie.We_ConstrainDOMStringParameters);
  częstotliwośćKlatek?: (ConstrainDouble | polskie.We_ConstrainDoubleRange);
  identyfikatorGrupy?: (ConstrainDOMString | polskie.We_ConstrainDOMStringParameters);
  wysokość?: (ConstrainULong | polskie.We_ConstrainULongRange);
  tłumienieSzumów?: (ConstrainBoolean | polskie.We_ConstrainBooleanParameters);
  częstotliwośćPróbkowania?: (ConstrainULong | polskie.We_ConstrainULongRange);
  rozmiarPróbki?: (ConstrainULong | polskie.We_ConstrainULongRange);
  szerokość?: (ConstrainULong | polskie.We_ConstrainULongRange);
}
interface Wy_MediaTrackConstraintSet {
  readonly proporcje?: ZPolami<ConstrainDouble, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly automatycznaRegulacjaWzmocnienia?: ZPolami<ConstrainBoolean, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly rozmycieTła?: ZPolami<ConstrainBoolean, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly liczbaKanałów?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly identyfikatorUrządzenia?: ZPolami<ConstrainDOMString, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly powierzchniaWyświetlania?: ZPolami<ConstrainDOMString, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly usuwanieEcha?: ZPolami<ConstrainBoolean, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly trybSkierowaniaKamery?: ZPolami<ConstrainDOMString, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly częstotliwośćKlatek?: ZPolami<ConstrainDouble, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly identyfikatorGrupy?: ZPolami<ConstrainDOMString, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly wysokość?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly tłumienieSzumów?: ZPolami<ConstrainBoolean, { dokładnie: 'exact'; idealnie: 'ideal' }>;
  readonly częstotliwośćPróbkowania?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly rozmiarPróbki?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
  readonly szerokość?: ZPolami<ConstrainULong, { dokładnie: 'exact'; idealnie: 'ideal'; maksimum: 'max'; minimum: 'min' }>;
}
interface We_ConstrainDoubleRange {
  dokładnie?: ConstrainDoubleRange['exact'];
  idealnie?: ConstrainDoubleRange['ideal'];
  maksimum?: ConstrainDoubleRange['max'];
  minimum?: ConstrainDoubleRange['min'];
}
interface Wy_ConstrainDoubleRange {
  readonly dokładnie?: ConstrainDoubleRange['exact'];
  readonly idealnie?: ConstrainDoubleRange['ideal'];
  readonly maksimum?: ConstrainDoubleRange['max'];
  readonly minimum?: ConstrainDoubleRange['min'];
}
interface We_ConstrainBooleanParameters {
  dokładnie?: ConstrainBooleanParameters['exact'];
  idealnie?: ConstrainBooleanParameters['ideal'];
}
interface Wy_ConstrainBooleanParameters {
  readonly dokładnie?: ConstrainBooleanParameters['exact'];
  readonly idealnie?: ConstrainBooleanParameters['ideal'];
}
interface We_ConstrainULongRange {
  dokładnie?: ConstrainULongRange['exact'];
  idealnie?: ConstrainULongRange['ideal'];
  maksimum?: ConstrainULongRange['max'];
  minimum?: ConstrainULongRange['min'];
}
interface Wy_ConstrainULongRange {
  readonly dokładnie?: ConstrainULongRange['exact'];
  readonly idealnie?: ConstrainULongRange['ideal'];
  readonly maksimum?: ConstrainULongRange['max'];
  readonly minimum?: ConstrainULongRange['min'];
}
interface We_ConstrainDOMStringParameters {
  dokładnie?: ConstrainDOMStringParameters['exact'];
  idealnie?: ConstrainDOMStringParameters['ideal'];
}
interface Wy_ConstrainDOMStringParameters {
  readonly dokładnie?: ConstrainDOMStringParameters['exact'];
  readonly idealnie?: ConstrainDOMStringParameters['ideal'];
}
interface We_AddressErrors {
  liniaAdresu?: AddressErrors['addressLine'];
  miasto?: AddressErrors['city'];
  kraj?: AddressErrors['country'];
  miejscowośćZależna?: AddressErrors['dependentLocality'];
  organizacja?: AddressErrors['organization'];
  telefon?: AddressErrors['phone'];
  kodPocztowy?: AddressErrors['postalCode'];
  odbiorca?: AddressErrors['recipient'];
  region?: AddressErrors['region'];
  kodSortowniczy?: AddressErrors['sortingCode'];
}
interface We_PaymentItem {
  kwota: (PaymentCurrencyAmount | polskie.We_PaymentCurrencyAmount);
  etykieta: PaymentItem['label'];
  oczekujący?: PaymentItem['pending'];
}
interface We_PaymentDetailsModifier {
  dodatkowePozycjeWyświetlane?: (PaymentItem | polskie.We_PaymentItem)[];
  dane?: PaymentDetailsModifier['data'];
  obsługiwaneMetody: PaymentDetailsModifier['supportedMethods'];
  łącznie?: (PaymentItem | polskie.We_PaymentItem);
}
interface We_PaymentShippingOption {
  kwota: (PaymentCurrencyAmount | polskie.We_PaymentCurrencyAmount);
  id: PaymentShippingOption['id'];
  etykieta: PaymentShippingOption['label'];
  wybrany?: PaymentShippingOption['selected'];
}
interface We_PayerErrors {
  email?: PayerErrors['email'];
  nazwa?: PayerErrors['name'];
  telefon?: PayerErrors['phone'];
}
interface Wy_AuthenticationExtensionsLargeBlobOutputs {
  readonly obiektBinarny?: AuthenticationExtensionsLargeBlobOutputs['blob'];
  readonly czyObsługiwane?: AuthenticationExtensionsLargeBlobOutputs['supported'];
  readonly liczbaZapisanychBajtów?: AuthenticationExtensionsLargeBlobOutputs['written'];
}
interface Wy_AuthenticationExtensionsPRFOutputs {
  readonly włączony?: AuthenticationExtensionsPRFOutputs['enabled'];
  readonly wyniki?: (AuthenticationExtensionsPRFValues & polskie.Wy_AuthenticationExtensionsPRFValues);
}
interface We_RTCRtpEncodingParameters {
  aktywny?: RTCRtpEncodingParameters['active'];
  maksPrzepływność?: RTCRtpEncodingParameters['maxBitrate'];
  maksKlatkiNaSekundę?: RTCRtpEncodingParameters['maxFramerate'];
  priorytetSieciowy?: RTCRtpEncodingParameters['networkPriority'];
  priorytet?: RTCRtpEncodingParameters['priority'];
  pomniejszRozdzielczość?: RTCRtpEncodingParameters['scaleResolutionDownBy'];
  rid?: RTCRtpEncodingParameters['rid'];
}
interface Wy_RTCRtpEncodingParameters {
  readonly aktywny?: RTCRtpEncodingParameters['active'];
  readonly maksPrzepływność?: RTCRtpEncodingParameters['maxBitrate'];
  readonly maksKlatkiNaSekundę?: RTCRtpEncodingParameters['maxFramerate'];
  readonly priorytetSieciowy?: RTCRtpEncodingParameters['networkPriority'];
  readonly priorytet?: RTCRtpEncodingParameters['priority'];
  readonly pomniejszRozdzielczość?: RTCRtpEncodingParameters['scaleResolutionDownBy'];
}
interface We_RTCIceServer {
  poświadczenie?: RTCIceServer['credential'];
  adresyURL: RTCIceServer['urls'];
  użytkownik?: RTCIceServer['username'];
}
interface Wy_RTCIceServer {
  readonly poświadczenie?: RTCIceServer['credential'];
  readonly adresyURL: RTCIceServer['urls'];
  readonly użytkownik?: RTCIceServer['username'];
}
interface We_RTCRtpCodecParameters {
  typŁadunku: RTCRtpCodecParameters['payloadType'];
  kanały?: RTCRtpCodecParameters['channels'];
  częstotliwośćZegara: RTCRtpCodecParameters['clockRate'];
  typMIME: RTCRtpCodecParameters['mimeType'];
  liniaFmtpSDP?: RTCRtpCodecParameters['sdpFmtpLine'];
}
interface Wy_RTCRtpCodecParameters {
  readonly typŁadunku: RTCRtpCodecParameters['payloadType'];
  readonly kanały?: RTCRtpCodecParameters['channels'];
  readonly częstotliwośćZegara: RTCRtpCodecParameters['clockRate'];
  readonly typMIME: RTCRtpCodecParameters['mimeType'];
  readonly liniaFmtpSDP?: RTCRtpCodecParameters['sdpFmtpLine'];
}
interface We_RTCRtpHeaderExtensionParameters {
  zaszyfrowane?: RTCRtpHeaderExtensionParameters['encrypted'];
  id: RTCRtpHeaderExtensionParameters['id'];
  uri: RTCRtpHeaderExtensionParameters['uri'];
}
interface Wy_RTCRtpHeaderExtensionParameters {
  readonly zaszyfrowane?: RTCRtpHeaderExtensionParameters['encrypted'];
}
interface We_RTCRtcpParameters {
  cname?: RTCRtcpParameters['cname'];
  zmniejszonyRozmiar?: RTCRtcpParameters['reducedSize'];
}
interface Wy_RTCRtcpParameters {
  readonly zmniejszonyRozmiar?: RTCRtcpParameters['reducedSize'];
}
interface We_AvcEncoderConfig {
  format?: AvcEncoderConfig['format'];
}
interface We_VideoEncoderEncodeOptionsForAvc {
  kwantyzator?: VideoEncoderEncodeOptionsForAvc['quantizer'];
}
interface Wy_EncodedAudioChunkMetadata {
  readonly konfiguracjaDekodera?: (AudioDecoderConfig & polskie.Wy_AudioDecoderConfig);
}
interface We_DeviceMotionEventAccelerationInit {
  x?: DeviceMotionEventAccelerationInit['x'];
  y?: DeviceMotionEventAccelerationInit['y'];
  współrzędnaZ?: DeviceMotionEventAccelerationInit['z'];
}
interface We_DeviceMotionEventRotationRateInit {
  alfa?: DeviceMotionEventRotationRateInit['alpha'];
  beta?: DeviceMotionEventRotationRateInit['beta'];
  gamma?: DeviceMotionEventRotationRateInit['gamma'];
}
interface We_AuthenticatorSelectionCriteria {
  sposóbPrzyłączeniaUwierzytelniacza?: AuthenticatorSelectionCriteria['authenticatorAttachment'];
  wymagajKluczaRezydentnego?: AuthenticatorSelectionCriteria['requireResidentKey'];
  kluczRezydentny?: AuthenticatorSelectionCriteria['residentKey'];
  weryfikacjaUżytkownika?: AuthenticatorSelectionCriteria['userVerification'];
}
interface Wy_AuthenticatorSelectionCriteria {
  readonly sposóbPrzyłączeniaUwierzytelniacza?: AuthenticatorSelectionCriteria['authenticatorAttachment'];
  readonly wymagajKluczaRezydentnego?: AuthenticatorSelectionCriteria['requireResidentKey'];
  readonly kluczRezydentny?: AuthenticatorSelectionCriteria['residentKey'];
  readonly weryfikacjaUżytkownika?: AuthenticatorSelectionCriteria['userVerification'];
}
interface We_PublicKeyCredentialDescriptor {
  id: PublicKeyCredentialDescriptor['id'];
  transporty?: PublicKeyCredentialDescriptor['transports'];
  typ: PublicKeyCredentialDescriptor['type'];
}
interface Wy_PublicKeyCredentialDescriptor {
  readonly transporty?: PublicKeyCredentialDescriptor['transports'];
  readonly typ: PublicKeyCredentialDescriptor['type'];
}
interface We_AuthenticationExtensionsClientInputs {
  identyfikatorAplikacji?: AuthenticationExtensionsClientInputs['appid'];
  właściwościPoświadczenia?: AuthenticationExtensionsClientInputs['credProps'];
  politykaOchronyPoświadczeń?: AuthenticationExtensionsClientInputs['credentialProtectionPolicy'];
  wymuśPolitykęOchronyPoświadczeń?: AuthenticationExtensionsClientInputs['enforceCredentialProtectionPolicy'];
  utwórzSekretHMAC?: AuthenticationExtensionsClientInputs['hmacCreateSecret'];
  dużyBlob?: (AuthenticationExtensionsLargeBlobInputs | polskie.We_AuthenticationExtensionsLargeBlobInputs);
  minDługośćPIN?: AuthenticationExtensionsClientInputs['minPinLength'];
  prf?: (AuthenticationExtensionsPRFInputs | polskie.We_AuthenticationExtensionsPRFInputs);
}
interface Wy_AuthenticationExtensionsClientInputs {
  readonly identyfikatorAplikacji?: AuthenticationExtensionsClientInputs['appid'];
  readonly właściwościPoświadczenia?: AuthenticationExtensionsClientInputs['credProps'];
  readonly politykaOchronyPoświadczeń?: AuthenticationExtensionsClientInputs['credentialProtectionPolicy'];
  readonly wymuśPolitykęOchronyPoświadczeń?: AuthenticationExtensionsClientInputs['enforceCredentialProtectionPolicy'];
  readonly utwórzSekretHMAC?: AuthenticationExtensionsClientInputs['hmacCreateSecret'];
  readonly dużyBlob?: (AuthenticationExtensionsLargeBlobInputs & polskie.Wy_AuthenticationExtensionsLargeBlobInputs);
  readonly minDługośćPIN?: AuthenticationExtensionsClientInputs['minPinLength'];
}
interface We_PublicKeyCredentialParameters {
  alg: PublicKeyCredentialParameters['alg'];
  typ: PublicKeyCredentialParameters['type'];
}
interface Wy_PublicKeyCredentialParameters {
  readonly typ: PublicKeyCredentialParameters['type'];
}
interface We_PublicKeyCredentialRpEntity {
  id?: PublicKeyCredentialRpEntity['id'];
  nazwa: PublicKeyCredentialRpEntity['name'];
}
interface Wy_PublicKeyCredentialRpEntity {
  readonly nazwa: PublicKeyCredentialRpEntity['name'];
}
interface We_PublicKeyCredentialUserEntity {
  nazwaWyświetlana: PublicKeyCredentialUserEntity['displayName'];
  id: PublicKeyCredentialUserEntity['id'];
  nazwa: PublicKeyCredentialUserEntity['name'];
}
interface Wy_PublicKeyCredentialUserEntity {
  readonly nazwaWyświetlana: PublicKeyCredentialUserEntity['displayName'];
  readonly nazwa: PublicKeyCredentialUserEntity['name'];
}
interface Wy_EncodedVideoChunkMetadata {
  readonly konfiguracjaDekodera?: (VideoDecoderConfig & polskie.Wy_VideoDecoderConfig);
}
interface We_WebTransportHash {
  algorytm?: WebTransportHash['algorithm'];
  wartość?: WebTransportHash['value'];
}
interface We_KeySystemTrackConfiguration {
  odporność?: KeySystemTrackConfiguration['robustness'];
}
interface We_PaymentCurrencyAmount {
  waluta: PaymentCurrencyAmount['currency'];
  wartość: PaymentCurrencyAmount['value'];
}
interface We_AuthenticationExtensionsPRFValues {
  pierwszy: AuthenticationExtensionsPRFValues['first'];
  sekunda?: AuthenticationExtensionsPRFValues['second'];
}
interface Wy_AuthenticationExtensionsPRFValues {
  readonly pierwszy: AuthenticationExtensionsPRFValues['first'];
  readonly sekunda?: AuthenticationExtensionsPRFValues['second'];
}
interface We_AuthenticationExtensionsLargeBlobInputs {
  odczyt?: AuthenticationExtensionsLargeBlobInputs['read'];
  obsługa?: AuthenticationExtensionsLargeBlobInputs['support'];
  zapisz?: AuthenticationExtensionsLargeBlobInputs['write'];
}
interface Wy_AuthenticationExtensionsLargeBlobInputs {
  readonly odczyt?: AuthenticationExtensionsLargeBlobInputs['read'];
  readonly obsługa?: AuthenticationExtensionsLargeBlobInputs['support'];
  readonly zapisz?: AuthenticationExtensionsLargeBlobInputs['write'];
}
interface We_AuthenticationExtensionsPRFInputs {
  eval?: (AuthenticationExtensionsPRFValues | polskie.We_AuthenticationExtensionsPRFValues);
  evalWedługPoświadczenia?: Record<string, (AuthenticationExtensionsPRFValues | polskie.We_AuthenticationExtensionsPRFValues)>;
}
interface Wy_AuthenticationExtensionsPRFInputs {
  readonly evalWedługPoświadczenia?: Record<string, (AuthenticationExtensionsPRFValues & polskie.Wy_AuthenticationExtensionsPRFValues)>;
}
}
}

export {};
