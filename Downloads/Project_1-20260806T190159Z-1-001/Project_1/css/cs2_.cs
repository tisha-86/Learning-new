using System;

class Program
{
    static void Main()
    {
        // Prompt the user to enter the number of elements
        Console.WriteLine("Enter the number of elements in the array:");
        int n = int.Parse(Console.ReadLine());

        int[] numbers = new int[n];

        // Input array elements
        Console.WriteLine("Enter the elements of the array:");
        for (int i = 0; i < n; i++)
        {
            numbers[i] = int.Parse(Console.ReadLine());
        }

        // Reverse the array
        Array.Reverse(numbers);

        // Print the reversed array
        Console.WriteLine("Reversed array:");
        foreach (int num in numbers)
        {
            Console.Write(num + " ");
        }
        Console.WriteLine();
    }
}
