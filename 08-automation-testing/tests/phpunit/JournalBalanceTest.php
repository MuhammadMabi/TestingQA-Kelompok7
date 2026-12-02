<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

class JournalBalanceTest extends TestCase
{
    /**
     * Check whether total debit and credit are balanced.
     */
    private function isBalanced(array $lines): bool
    {
        $totalDebit = array_sum(
            array_column($lines, 'debit')
        );

        $totalCredit = array_sum(
            array_column($lines, 'credit')
        );

        return round($totalDebit, 2) === round($totalCredit, 2);
    }

    /**
     * UT-001
     * Journal dengan total debit dan credit sama harus balanced.
     */
    public function test_journal_is_balanced_when_debit_equals_credit(): void
    {
        $lines = [
            [
                'debit' => 1000000,
                'credit' => 0,
            ],
            [
                'debit' => 0,
                'credit' => 1000000,
            ],
        ];

        $this->assertTrue(
            $this->isBalanced($lines)
        );
    }

    /**
     * UT-002
     * Journal dengan total debit dan credit berbeda harus unbalanced.
     */
    public function test_journal_is_unbalanced_when_debit_does_not_equal_credit(): void
    {
        $lines = [
            [
                'debit' => 1000000,
                'credit' => 0,
            ],
            [
                'debit' => 0,
                'credit' => 900000,
            ],
        ];

        $this->assertFalse(
            $this->isBalanced($lines)
        );
    }
}