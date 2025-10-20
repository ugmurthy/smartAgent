import random
import string

def generate_random_string(length):
    """
    Generate a random string of specified length.
    The string can contain uppercase and lowercase alphabets, numbers,
    and special characters #$%^&-
    
    Args:
        length (int): The length of the random string to generate
        
    Returns:
        str: A random string of the specified length
    """
    # Define the character set
    letters = string.ascii_letters  # includes both uppercase and lowercase
    digits = string.digits  # 0-9
    special_chars = "#$%^&-"
    
    # Combine all possible characters
    all_characters = letters + digits + special_chars
    
    # Generate the random string
    random_string = ''.join(random.choice(all_characters) for _ in range(length))
    
    return random_string

# Example usage
if __name__ == "__main__":
    # Generate a random string of length 10
    print(generate_random_string(10))
    
    # Generate a random string of length 20
    print(generate_random_string(20))