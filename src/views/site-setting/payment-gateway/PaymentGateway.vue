<template>
  <v-card>
    <v-card-title>
      <v-row>
        <v-col cols="12" md="6">
          <h3>Payment Gateway Settings</h3>
          <small>Manage Payment gateways on your website checkout</small>
        </v-col>
        <v-col cols="12" md="6" class="text-right">
          <v-btn
            class="btn btn-primary"
            @click.prevent="openDialog"
            v-if="!loading"
          >
            <i class="fas fa-plus"></i>Add payment Gateways
          </v-btn>
        </v-col>
      </v-row>
    </v-card-title>
    <v-card-text>
      <div class="row my-2" v-if="setting.payment_gateways.includes('bank')">
        <div class="col-xl-4 col-lg-4 col-md-4 col-sm-12">
          <img
            src="/media/payment-options/manual-payment-icon.png"
            class="payment-partner-logo"
            alt="manual-payment-icon.png"
          />
          <p>Setup manual payment options</p>
        </div>
        <div class="col-xl-8 col-lg-8 col-md-8 col-sm-12">
          <div class="row">
            <div class="col-md-7">
              <p>
                Manual payment allows you to collect payment offline from the
                customer. Offline payments includes Cash on Delivery, Bank
                Deposit, Wire Transfer or Pay on Invoice.
              </p>
              <div class="kt-form">
                <v-switch
                  v-model="bank.is_active"
                  label="Status"
                  color="blue"
                ></v-switch>
                <div v-if="bank.is_active">
                  <v-file-input
                    v-model="bank.bank_qr_code_file"
                    label="Bank QR code"
                    placeholder="Bank QR code"
                    prepend-icon=""
                    prepend-inner-icon="mdi-file"
                    variant="outlined"
                  ></v-file-input>
                  <v-img
                    class="mb-3"
                    max-width="150"
                    v-if="bank.bank_qr_code_path"
                    :src="bank.bank_qr_code_path.original"
                  ></v-img>
                  <ckeditor
                    :editor="editor"
                    v-model="bank.description"
                  ></ckeditor>

                  <v-btn
                    @click="savePaymentGateways('bank')"
                    class="mt-3 btn btn-primary"
                  >
                    {{ bank.id ? "Update" : "Save" }}
                  </v-btn>
                </div>
              </div>
            </div>
            <div class="col-md-5 p-5">
              <div class="payment_details">
                <img src="/media/payment-options/cash-payment.png" />
                <img src="/media/payment-options/bank-deposit-icon.png" />
                <img src="/media/payment-options/invoicing-icon.png" />
                <hr />
                <h6>Supported payment</h6>
                <ul>
                  <li>Cash on Delivery</li>
                  <li>Bank Transfer</li>
                  <li>Gift Credits</li>
                  <li>Invoicing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <v-divider></v-divider>

      <div class="row my-2" v-if="setting.payment_gateways.includes('khalti')">
        <div class="col-xl-4 col-lg-4 col-md-4 col-sm-12">
          <img
            src="/media/payment-options/khalti-logo.png"
            class="payment-partner-logo"
            alt="khalti-logo.png"
          />
          <p>
            For more details on stripe merchant registration, visit
            <a href="https://khalti.com">Visit Khalti Website</a>
          </p>
        </div>
        <div class="col-xl-8 col-lg-8 col-md-8 col-sm-12">
          <div class="row">
            <div class="col-md-7">
              <p>
                Khalti is a mobile wallet, payment gateway & service provider in
                Nepal. Launched in January 2017, Khalti is an emerging online
                payment solution in Nepal. It allows users to pay for a range of
                services like basic utility payments, hotel bookings, movie and
                domestic flight tickets, events and many more. It is operated
                and owned by Sparrow Pay Pvt. Ltd.
              </p>
              <div v-if="showKhalti">
                <v-switch
                  v-model="khalti.is_active"
                  label="Status"
                  color="blue"
                ></v-switch>
                <v-switch
                  v-model="khalti.is_sandbox"
                  label="Sandbox"
                  color="blue"
                ></v-switch>
                <div v-if="khalti.is_active">
                  <v-text-field
                    placeholder="Khalti Live Public Key"
                    v-model="khalti.public_key"
                    variant="outlined"
                  ></v-text-field>

                  <p
                    class="text-danger font-weight-bold"
                    v-if="v$.khalti.public_key.$error"
                  >
                    Public Key is required
                  </p>

                  <v-text-field
                    placeholder="Khalti Live Private Key"
                    v-model="khalti.private_key"
                    variant="outlined"
                  ></v-text-field>

                  <p
                    class="text-danger font-weight-bold"
                    v-if="v$.khalti.private_key.$error"
                  >
                    Private Key is required
                  </p>
                  <br />
                  <v-btn
                    @click="savePaymentGateways('khalti')"
                    class="mt-3 btn btn-primary"
                  >
                    {{ khalti.id ? "Update" : "Save" }}
                  </v-btn>
                </div>
              </div>
              <div class="d-flex mt-6" v-else>
                <v-img
                  max-width="50"
                  src="/media/payment-options/secure.png"
                ></v-img>
                <v-btn
                  class="mt-2 ml-3 btn btn-primary"
                  @click.once="showPaymentGateways('khalti')"
                  >Click here to edit</v-btn
                >
              </div>
            </div>
            <div class="col-md-5 p-5">
              <div class="payment_details">
                <img src="/media/payment-options/wallet-icon.png" />
                <img src="/media/payment-options/bank-deposit-icon.png" />
                <img src="/media/payment-options/invoicing-icon.png" />
                <hr />
                <h6>Supported payment</h6>
                <ul>
                  <li>Digital Wallet</li>
                  <li>Load fund through bank</li>
                  <li>Load fund via credit/debit card</li>
                  <li>Invoicing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <v-divider v-if="setting.payment_gateways.includes('khalti')"></v-divider>

      <div class="row my-2" v-if="setting.payment_gateways.includes('esewa')">
        <div class="col-xl-4 col-lg-4 col-md-4 col-sm-12">
          <img
            src="/media/payment-options/esewa-logo.png"
            class="payment-partner-logo"
            alt="esewa-logo.png"
          />
          <p>
            For more details on stripe merchant registration, visit
            <a href="https://esewa.com.np">Visit Esewa Website</a>
          </p>
        </div>
        <div class="col-xl-8 col-lg-8 col-md-8 col-sm-12">
          <div class="row">
            <div class="col-md-7">
              <p>
                eSewa – Nepal’s first online payment gateway is a comprehensive
                online payment solution. With eSewa digital wallet, customers
                can pay, send and receive money simply using their mobile phone
                and the Internet instantly. We have been operation since 2009
                and have been licensed by Nepal Rastra Bank as Payment Service
                Provider.
              </p>
              <div v-if="showEsewa">
                <v-switch
                  v-model="esewa.is_active"
                  label="Status"
                  color="blue"
                ></v-switch>
                <v-switch
                  v-model="esewa.is_sandbox"
                  label="Sandbox"
                  color="blue"
                ></v-switch>
                <div v-if="esewa.is_active">
                  <v-text-field
                    placeholder="Esewa Merchant Code"
                    v-model="esewa.merchant_id"
                    variant="outlined"
                  ></v-text-field>
                  <p
                    class="text-danger font-weight-bold"
                    v-if="v$.esewa.merchant_id.$error"
                  >
                    Merchant Key is required
                  </p>

                  <br />
                  <v-btn
                    @click="savePaymentGateways('esewa')"
                    class="btn btn-primary"
                  >
                    {{ esewa.id ? "Update" : "Save" }}
                  </v-btn>
                </div>
              </div>
              <div class="d-flex mt-6" v-else>
                <v-img
                  max-width="50"
                  src="/media/payment-options/secure.png"
                ></v-img>
                <v-btn
                  class="mt-2 ml-3 btn btn-primary"
                  @click.once="showPaymentGateways('esewa')"
                  >Click here to edit</v-btn
                >
              </div>
            </div>
            <div class="col-md-5 p-5">
              <div class="payment_details">
                <img src="/media/payment-options/wallet-icon.png" />
                <img src="/media/payment-options/bank-deposit-icon.png" />
                <img src="/media/payment-options/invoicing-icon.png" />
                <hr />
                <h6>Supported payment</h6>
                <ul>
                  <li>Digital Wallet</li>
                  <li>Load fund through bank</li>
                  <li>Load fund via credit/debit card</li>
                  <li>Invoicing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <v-divider v-if="setting.payment_gateways.includes('esewa')"></v-divider>

      <div class="row my-2" v-if="setting.payment_gateways.includes('paypal')">
        <div class="col-xl-4 col-lg-4 col-md-4 col-sm-12">
          <img
            src="/media/payment-options/paypal-logo.png"
            class="payment-partner-logo"
            alt="paypal-logo.png"
          />
          <p>
            For more details on paypal business registration, visit
            <a href="https://paypal.com">Visit Paypal Website</a>
          </p>
        </div>
        <div class="col-xl-8 col-lg-8 col-md-8 col-sm-12">
          <div class="row">
            <div class="col-md-7">
              <p>
                To start accepting payments, enter the email address where your
                payments should be sent. This email address should be the same
                one associated with your PayPal account. If you don’t have a
                PayPal account, you can set it up later using the same email
                address that you’ve provided here.
              </p>
              <div v-if="showPaypal">
                <v-switch
                  v-model="paypal.is_active"
                  label="Status"
                  color="blue"
                ></v-switch>
                <v-switch
                  v-model="paypal.is_sandbox"
                  label="Sandbox"
                  color="blue"
                ></v-switch>
                <div class="" v-if="paypal.is_active">
                  <v-text-field
                    placeholder="Paypal Live Public Key"
                    v-model="paypal.public_key"
                    variant="outlined"
                  ></v-text-field>

                  <p
                    class="text-danger font-weight-bold"
                    v-if="v$.paypal.public_key.$error"
                  >
                    Public Key is required
                  </p>

                  <v-text-field
                    placeholder="Paypal Live Private Key"
                    v-model="paypal.private_key"
                    variant="outlined"
                  ></v-text-field>

                  <p
                    class="text-danger font-weight-bold"
                    v-if="v$.paypal.private_key.$error"
                  >
                    Private Key is required
                  </p>
                  <br />
                  <v-btn
                    @click="savePaymentGateways('paypal')"
                    class="btn btn-primary"
                  >
                    {{ paypal.id ? "Update" : "Save" }}
                  </v-btn>
                </div>
              </div>
              <div class="d-flex mt-6" v-else>
                <v-img
                  max-width="50"
                  src="/media/payment-options/secure.png"
                ></v-img>
                <v-btn
                  class="mt-2 ml-3 btn btn-primary"
                  @click.once="showPaymentGateways('paypal')"
                  >Click here to edit</v-btn
                >
              </div>
            </div>
            <div class="col-md-5 p-5">
              <div class="payment_details">
                <img
                  src="/media/payment-options/paypal-icon.png"
                  alt="paypal-logo.png"
                />
                <img
                  src="/media/payment-options/visa-icon.png"
                  alt="visa-icon.png"
                />
                <img
                  src="/media/payment-options/mastercard-icon.png"
                  alt="mastercard-icon.png"
                />
                <img
                  src="/media/payment-options/invoicing-icon.png"
                  alt="invoicing-icon.png"
                />
                <hr />
                <h6>Supported payment</h6>
                <ul>
                  <li>Credit & Debit Card</li>
                  <li>Apple Pay</li>
                  <li>Invoicing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <v-divider v-if="setting.payment_gateways.includes('paypal')"></v-divider>

      <div class="row my-2" v-if="setting.payment_gateways.includes('stripe')">
        <div class="col-xl-4 col-lg-4 col-md-4 col-sm-12">
          <img
            src="/media/payment-options/stripe-logo.png"
            class="payment-partner-logo"
            alt="stripe-logo.png"
          />
          <p>
            For more details on stripe merchant registration, visit
            <a href="https://stripe.com">Stripe Website</a>
          </p>
        </div>
        <div class="col-xl-8 col-lg-8 col-md-8 col-sm-12">
          <div class="row">
            <div class="col-md-7">
              <p>
                Stripe is the easiest way to accept credit cards. Process major
                international debit or credit cards, including Visa, MasterCard
                and American Express. You don’t need a merchant account, so you
                can start accepting payments today.
              </p>
              <p>
                Click "Connect with Stripe", create a free Stripe account in a
                few minutes and start processing payments immediately.
              </p>
              <p>
                By enabling payments through Stripe, you will be accepting
                Stripe Services Agreement. Please refer to the list of
                Prohibited Businesses before registering for and opening a
                Stripe account.
              </p>
              <div v-if="showStripe">
                <v-switch
                  v-model="stripe.is_active"
                  label="Status"
                  color="blue"
                ></v-switch>
                <v-switch
                  v-model="stripe.is_sandbox"
                  label="Sandbox"
                  color="blue"
                ></v-switch>
                <div class="" v-if="stripe.is_active">
                  <v-text-field
                    placeholder="Stripe Live Public Key"
                    v-model="stripe.public_key"
                    variant="outlined"
                  ></v-text-field>

                  <p
                    class="text-danger font-weight-bold"
                    v-if="v$.stripe.public_key.$error"
                  >
                    Public Key is required
                  </p>

                  <v-text-field
                    placeholder="Stripe Live Private Key"
                    v-model="stripe.private_key"
                    variant="outlined"
                  ></v-text-field>

                  <p
                    class="text-danger font-weight-bold"
                    v-if="v$.stripe.private_key.$error"
                  >
                    Private Key is required
                  </p>
                  <v-btn
                    variant="text"
                    @click="savePaymentGateways('stripe')"
                    class="btn btn-primary"
                  >
                    {{ stripe.id ? "Update" : "Save" }}
                  </v-btn>
                </div>
              </div>
              <div class="d-flex mt-6" v-else>
                <v-img
                  max-width="50"
                  src="/media/payment-options/secure.png"
                ></v-img>
                <v-btn
                  class="mt-2 ml-3 btn btn-primary"
                  @click.once="showPaymentGateways('stripe')"
                  >Click here to edit</v-btn
                >
              </div>
            </div>
            <div class="col-md-5 p-5">
              <div class="payment_details">
                <img
                  src="/media/payment-options/visa-icon.png"
                  alt="visa-icon.png"
                />
                <img
                  src="/media/payment-options/mastercard-icon.png"
                  alt="mastercard-icon.png"
                />
                <img
                  src="/media/payment-options/invoicing-icon.png"
                  alt="invoicing-icon.png"
                />
                <hr />
                <h6>Supported payment</h6>
                <ul>
                  <li>Credit & Debit Card</li>
                  <li>Apple Pay</li>
                  <li>Invoicing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </v-card-text>

    <v-dialog persistent width="750" v-model="dialog">
      <v-card>
        <v-card-title class="headline"
          >Select payment gateway to use</v-card-title
        >

        <v-card-text>
          <p>
            You can select one or more of the payment options available to use
            as a checkout option on your website.
          </p>
          <v-select
            label="Select payment gateway"
            v-model="setting.payment_gateways"
            :error="v$.setting.payment_gateways.$error"
            :items="types"
            item-title="title"
            item-value="value"
            variant="outlined"
            closable-chips
            clearable
            multiple
            chips
            dense
          ></v-select>
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn variant="text" @click="closeDialog">Close</v-btn>
          <v-btn class="btn btn-primary" dark @click="update">Update</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, inject, computed } from "vue";
import PaymentGatewayService from "@/services/payment-gateway/PaymentGatewayService";
import { required, requiredIf } from "@vuelidate/validators";
import { useVuelidate } from "@vuelidate/core";
import GeneralComposable from "@/composable/GeneralComposable";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

const paymentGatewayService = new PaymentGatewayService();
export default defineComponent({
  name: "payment-gateway",
  props: ["siteSetting"],
  emits: ["update-setting", "update-data"],
  setup(props, { emit }) {
    const snotify: any = inject("vue3-notify");

    const generalComposable = GeneralComposable();

    const verification = ref({});

    const setting = computed({
      // getter
      get() {
        return props.siteSetting;
      },
      // setter
      set(newValue: any) {
        // Note: we are using destructuring assignment syntax here.
        emit("update-data", newValue);
      },
    });

    const loading = ref(false);

    const dialog = ref(false);

    const showKhalti = ref(false);

    const showEsewa = ref(false);

    const showStripe = ref(false);

    const showPaypal = ref(false);

    const showBank = ref(false);

    const editor = ClassicEditor;

    const types = ref([
      { title: "Bank", value: "bank" },
      { title: "Khalti", value: "khalti" },
      { title: "Esewa", value: "esewa" },
      { title: "Paypal", value: "paypal" },
      { title: "Stripe", value: "stripe" },
    ]);

    const rules = {
      khalti: {
        public_key: { required },
        private_key: { required },
      },
      esewa: {
        merchant_id: { required },
      },
      paypal: {
        public_key: { required },
        private_key: { required },
      },
      stripe: {
        public_key: { required },
        private_key: { required },
      },
      bank: {
        bank_qr_code_file: {
          required: requiredIf(function () {
            return !bank.value.id;
          }),
        },
      },
      setting: {
        payment_gateways: { required },
      },
    };

    const khalti: any = ref({
      type: "khalti",
      is_sandbox: "",
      public_key: "",
      private_key: "",
      commission: "",
      return_url: "",
      title: "",
      merchant_id: "",
      description: "",
    });

    const esewa: any = ref({
      type: "esewa",
      is_sandbox: "",
      public_key: "",
      private_key: "",
      commission: "",
      return_url: "",
      merchant_id: "",
      description: "",
    });

    const paypal: any = ref({
      type: "paypal",
      is_sandbox: "",
      public_key: "",
      private_key: "",
      commission: "",
      return_url: "",
      merchant_id: "",
      description: "",
    });

    const stripe: any = ref({
      type: "stripe",
      is_sandbox: "",
      public_key: "",
      private_key: "",
      commission: "",
      return_url: "",
      merchant_id: "",
      description: "",
    });

    const bank: any = ref({
      type: "bank",
      bank_qr_code_file: [],
      is_sandbox: "",
      public_key: "",
      private_key: "",
      commission: "",
      return_url: "",
      merchant_id: "",
      description: "",
    });

    const v$ = useVuelidate(rules, {
      khalti,
      bank,
      esewa,
      paypal,
      stripe,
      setting,
    });

    onMounted(() => {
      getPaymentGateways();
    });

    function openDialog() {
      dialog.value = true;
    }

    function closeDialog() {
      dialog.value = false;
    }

    function update() {
      v$.value.setting.$touch();
      if (v$.value.setting.$error) {
        setTimeout(() => {
          v$.value.setting.$reset();
        }, 3000);
      } else {
        emit("update-setting");
        closeDialog();
      }
    }

    function showPaymentGateways(type: string) {
      switch (type) {
        case "khalti":
          khalti.value.private_key = "";
          khalti.value.public_key = "";
          showKhalti.value = true;
          break;
        case "esewa":
          esewa.value.merchant_id = "";
          showEsewa.value = true;
          break;
        case "paypal":
          paypal.value.private_key = "";
          paypal.value.public_key = "";
          showPaypal.value = true;
          break;
        case "stripe":
          stripe.value.private_key = "";
          stripe.value.public_key = "";
          showStripe.value = true;
          break;
        default:
          break;
      }
    }

    function savePaymentGateways(type: string) {
      switch (type) {
        case "bank":
          v$.value.bank.$touch();
          if (v$.value.bank.$error) {
            setTimeout(() => {
              v$.value.bank.$reset();
            }, 3000);
          } else {
            savePayment(bank.value);
          }
          break;
        case "khalti":
          v$.value.khalti.$touch();
          if (v$.value.khalti.$error) {
            setTimeout(() => {
              v$.value.khalti.$reset();
            }, 3000);
          } else {
            savePayment(khalti.value);
          }
          break;
        case "esewa":
          v$.value.esewa.$touch();
          if (v$.value.esewa.$error) {
            setTimeout(() => {
              v$.value.esewa.$reset();
            }, 3000);
          } else {
            savePayment(esewa.value);
          }
          break;
        case "paypal":
          v$.value.paypal.$touch();
          if (v$.value.paypal.$error) {
            setTimeout(() => {
              v$.value.paypal.$reset();
            }, 3000);
          } else {
            savePayment(paypal.value);
          }
          break;
        case "stripe":
          v$.value.stripe.$touch();
          if (v$.value.stripe.$error) {
            setTimeout(() => {
              v$.value.stripe.$reset();
            }, 3000);
          } else {
            savePayment(stripe.value);
          }
          break;
        default:
          break;
      }
    }

    function savePayment(payment: any) {
      let fd = generalComposable.convertToFormData(payment);
      if (payment.id == null) {
        paymentGatewayService.store(fd).then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Payment gateway updated");
            getPaymentGateways();
          }
        });
      } else {
        paymentGatewayService.update(payment.id, fd).then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Payment gateway updated");
            getPaymentGateways();
          }
        });
      }
    }

    function getPaymentGateways() {
      paymentGatewayService.getPaymentGateways().then((response) => {
        if (response.data.khalti) {
          khalti.value = response.data.khalti;

          showKhalti.value = !!khalti.value.is_sandbox;
        }
        if (response.data.esewa) {
          esewa.value = response.data.esewa;

          showEsewa.value = !!esewa.value.is_sandbox;
        }
        if (response.data.stripe) {
          stripe.value = response.data.stripe;

          showStripe.value = !!stripe.value.is_sandbox;
        }
        if (response.data.paypal) {
          paypal.value = response.data.paypal;

          showPaypal.value = !!paypal.value.is_sandbox;
        }
        if (response.data.bank) {
          bank.value = response.data.bank;

          showBank.value = !!bank.value.is_sandbox;
        }
      });
    }

    return {
      v$,
      bank,
      types,
      khalti,
      stripe,
      esewa,
      paypal,
      dialog,
      update,
      setting,
      loading,
      showKhalti,
      showEsewa,
      showStripe,
      showPaypal,
      showBank,
      editor,
      openDialog,
      closeDialog,
      verification,
      showPaymentGateways,
      savePaymentGateways,
    };
  },
});
</script>
