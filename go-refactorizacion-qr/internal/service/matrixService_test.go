package service

import (
	"math"
	"testing"
)

func approxEqual(a, b, eps float64) bool {
	return math.Abs(a-b) <= eps
}

func matMul(A [][]float64, B [][]float64) [][]float64 {
	m := len(A)
	p := len(A[0])
	// B is p x n
	n := len(B[0])
	C := make([][]float64, m)
	for i := range C {
		C[i] = make([]float64, n)
	}
	for i := 0; i < m; i++ {
		for k := 0; k < p; k++ {
			for j := 0; j < n; j++ {
				C[i][j] += A[i][k] * B[k][j]
			}
		}
	}
	return C
}

func TestQRRefactoring(t *testing.T) {

	t.Run("2x2 matrix", func(t *testing.T) {
		// A simple full-rank 2x2 matrix
		A := [][]float64{
			{1, 1},
			{1, 2},
		}

		Q, R, err := QRRefactoring(A)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}

		// Check Q*R == A
		recon := matMul(Q, R)
		eps := 1e-9
		for i := 0; i < len(A); i++ {
			for j := 0; j < len(A[0]); j++ {
				if !approxEqual(recon[i][j], A[i][j], eps) {
					t.Fatalf("reconstruction mismatch at (%d,%d): got %v want %v", i, j, recon[i][j], A[i][j])
				}
			}
		}

		// Check Q columns are orthonormal
		m := len(Q)
		n := len(Q[0])
		for c := 0; c < n; c++ {
			// norm
			norm := 0.0
			for i := 0; i < m; i++ {
				norm += Q[i][c] * Q[i][c]
			}
			if !approxEqual(norm, 1.0, 1e-9) {
				t.Fatalf("Q column %d not unit norm: %v", c, norm)
			}
			// orthogonality with previous columns
			for d := 0; d < c; d++ {
				dot := 0.0
				for i := 0; i < m; i++ {
					dot += Q[i][c] * Q[i][d]
				}
				if !approxEqual(dot, 0.0, 1e-9) {
					t.Fatalf("Q columns %d and %d not orthogonal: dot=%v", c, d, dot)
				}
			}
		}

		// Check R is upper triangular (entries below diagonal ~ 0)
		for i := 0; i < len(R); i++ {
			for j := 0; j < i; j++ {
				if math.Abs(R[i][j]) > 1e-9 {
					t.Fatalf("R not upper-triangular: R[%d][%d]=%v", i, j, R[i][j])
				}
			}
		}
	})

	t.Run("3x3 matrix", func(t *testing.T) {
		// A simple full-rank 3x3 matrix
		A := [][]float64{
			{12, -51, 4},
			{6, 167, -68},
			{-4, 24, -41},
		}

		Q, R, err := QRRefactoring(A)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}

		// Check Q*R == A
		recon := matMul(Q, R)
		eps := 1e-8
		for i := 0; i < len(A); i++ {
			for j := 0; j < len(A[0]); j++ {
				if !approxEqual(recon[i][j], A[i][j], eps) {
					t.Fatalf("3x3 reconstruction mismatch at (%d,%d): got %v want %v", i, j, recon[i][j], A[i][j])
				}
			}
		}

		// Check Q columns are orthonormal
		m := len(Q)
		n := len(Q[0])
		for c := 0; c < n; c++ {
			// norm
			norm := 0.0
			for i := 0; i < m; i++ {
				norm += Q[i][c] * Q[i][c]
			}
			if !approxEqual(norm, 1.0, 1e-8) {
				t.Fatalf("Q column %d not unit norm: %v", c, norm)
			}
			// orthogonality with previous columns
			for d := 0; d < c; d++ {
				dot := 0.0
				for i := 0; i < m; i++ {
					dot += Q[i][c] * Q[i][d]
				}
				if !approxEqual(dot, 0.0, 1e-8) {
					t.Fatalf("Q columns %d and %d not orthogonal: dot=%v", c, d, dot)
				}
			}
		}

		// Check R is upper triangular (entries below diagonal ~ 0)
		for i := 0; i < len(R); i++ {
			for j := 0; j < i; j++ {
				if math.Abs(R[i][j]) > 1e-8 {
					t.Fatalf("R not upper-triangular: R[%d][%d]=%v", i, j, R[i][j])
				}
			}
		}
	})
}

func TestQRRefactoring_DependentColumns(t *testing.T) {
	// Two identical columns -> linearly dependent
	A := [][]float64{
		{1, 2},
		{2, 4},
	}

	_, _, err := QRRefactoring(A)
	if err == nil {
		t.Fatalf("expected error for linearly dependent columns, got nil")
	}
}
