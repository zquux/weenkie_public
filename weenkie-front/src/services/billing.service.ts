import { axiosWithAuth } from "@/api/interceptors"
import { IBillingResponse } from "@/type/billing.types"

class BillingService {
    private readonly BASE_URL = '/pricing'

    async getStripeUrl () {
        const response = await axiosWithAuth.post<string>(
            `${this.BASE_URL}/checkout`
        )

        return response.data
    }
}

export const billingService = new BillingService()