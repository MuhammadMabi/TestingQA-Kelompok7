<?php

namespace Tests\Feature;

use Tests\TestCase;

class HttpEndpointTest extends TestCase
{
    /**
     * HTTP-001
     * Public landing page dapat diakses tanpa login.
     */
    public function test_guest_can_access_landing_page(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
    }

    /**
     * HTTP-002
     * Guest dapat mengakses halaman login.
     */
    public function test_guest_can_access_login_page(): void
    {
        $response = $this->get('/login');

        $response->assertStatus(200);
    }

    /**
     * HTTP-003
     * Dashboard memerlukan authentication.
     */
    public function test_guest_cannot_access_dashboard(): void
    {
        $response = $this->get('/accounting/dashboard');

        $response->assertRedirect(route('login'));
    }

    /**
     * HTTP-004
     * Profile memerlukan authentication.
     */
    public function test_guest_cannot_access_profile(): void
    {
        $response = $this->get('/accounting/profile');

        $response->assertRedirect(route('login'));
    }

    /**
     * HTTP-005
     * Chart of Accounts memerlukan authentication.
     */
    public function test_guest_cannot_access_chart_of_accounts(): void
    {
        $response = $this->get('/accounting/accounts');

        $response->assertRedirect(route('login'));
    }

    /**
     * HTTP-006
     * General Journal memerlukan authentication.
     */
    public function test_guest_cannot_access_general_journal(): void
    {
        $response = $this->get('/accounting/journal-entries');

        $response->assertRedirect(route('login'));
    }

    /**
     * HTTP-007
     * General Ledger memerlukan authentication.
     */
    public function test_guest_cannot_access_general_ledger(): void
    {
        $response = $this->get('/accounting/general-ledger');

        $response->assertRedirect(route('login'));
    }

    /**
     * HTTP-008
     * Trial Balance memerlukan authentication.
     */
    public function test_guest_cannot_access_trial_balance(): void
    {
        $response = $this->get('/accounting/reports/trial-balance');

        $response->assertRedirect(route('login'));
    }

    /**
     * HTTP-009
     * Profit and Loss memerlukan authentication.
     */
    public function test_guest_cannot_access_profit_and_loss(): void
    {
        $response = $this->get('/accounting/reports/profit-loss');

        $response->assertRedirect(route('login'));
    }

    /**
     * HTTP-010
     * Balance Sheet memerlukan authentication.
     */
    public function test_guest_cannot_access_balance_sheet(): void
    {
        $response = $this->get('/accounting/reports/balance-sheet');

        $response->assertRedirect(route('login'));
    }
}